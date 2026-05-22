using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Security.Claims;
using RecipeNestAPI.Data;
using RecipeNestAPI.DTOs;
using RecipeNestAPI.Models;

namespace RecipeNestAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class RecipesController : ControllerBase
    {
        private readonly AppDbContext _context;
        private readonly IWebHostEnvironment _environment;

        public RecipesController(AppDbContext context, IWebHostEnvironment environment)
        {
            _context = context;
            _environment = environment;
        }

        // GET: api/Recipes/trending
        [HttpGet("trending")]
        public async Task<ActionResult<IEnumerable<RecipeDto>>> GetTrendingRecipes()
        {
            return await _context.Recipes
                .Where(r => r.Status == RecipeStatus.Approved && r.IsTrending)
                .Include(r => r.Category)
                .Include(r => r.Chef)
                .OrderByDescending(r => r.CreatedAt)
                .Take(4)
                .Select(r => new RecipeDto
                {
                    Id = r.Id,
                    Title = r.Title,
                    Description = r.Description,
                    ImageUrl = r.ImageUrl,
                    CookTimeMinutes = r.CookTimeMinutes,
                    Servings = r.Servings,
                    Ingredients = r.Ingredients,
                    CookingSteps = r.CookingSteps,
                    Status = r.Status.ToString(),
                    IsTrending = r.IsTrending,
                    CategoryId = r.CategoryId,
                    CategoryName = r.Category.Name,
                    CategorySlug = r.Category.Slug,
                    ChefId = r.ChefId,
                    ChefName = r.Chef.FullName,
                    CreatedAt = r.CreatedAt
                })
                .ToListAsync();
        }

        // GET: api/Recipes (Public: Only Approved)
        [HttpGet]
        public async Task<ActionResult<IEnumerable<RecipeDto>>> GetRecipes([FromQuery] string? category = null)
        {
            var query = _context.Recipes
                .Where(r => r.Status == RecipeStatus.Approved)
                .Include(r => r.Category)
                .Include(r => r.Chef)
                .AsQueryable();

            if (!string.IsNullOrWhiteSpace(category))
            {
                var targetSlug = category.Trim().ToLower();
                query = query.Where(r => r.Category.Slug.ToLower() == targetSlug);
            }

            return await query.Select(r => new RecipeDto
                {
                    Id = r.Id,
                    Title = r.Title,
                    Description = r.Description,
                    ImageUrl = r.ImageUrl,
                    CookTimeMinutes = r.CookTimeMinutes,
                    Servings = r.Servings,
                    Ingredients = r.Ingredients,
                    CookingSteps = r.CookingSteps,
                    Status = r.Status.ToString(),
                    IsTrending = r.IsTrending,
                    CategoryId = r.CategoryId,
                    CategoryName = r.Category.Name,
                    CategorySlug = r.Category.Slug,
                    ChefId = r.ChefId,
                    ChefName = r.Chef.FullName,
                    CreatedAt = r.CreatedAt
                })
                .ToListAsync();
        }

        // GET: api/Recipes/5
        [HttpGet("{id:int}")]
        public async Task<ActionResult<RecipeDto>> GetRecipe(int id)
        {
            var r = await _context.Recipes
                .Include(r => r.Category)
                .Include(r => r.Chef)
                .FirstOrDefaultAsync(r => r.Id == id);

            if (r == null) return NotFound();

            // Prevent public from viewing pending/rejected unless they are the chef or admin
            var currentUserId = User.FindFirstValue(ClaimTypes.NameIdentifier);
            var role = User.FindFirstValue(ClaimTypes.Role);

            if (r.Status != RecipeStatus.Approved)
            {
                if (role != "Admin" && (role != "Chef" || currentUserId != r.ChefId.ToString()))
                    return Forbid();
            }

            return new RecipeDto
            {
                Id = r.Id,
                Title = r.Title,
                Description = r.Description,
                ImageUrl = r.ImageUrl,
                CookTimeMinutes = r.CookTimeMinutes,
                Servings = r.Servings,
                Ingredients = r.Ingredients,
                CookingSteps = r.CookingSteps,
                Status = r.Status.ToString(),
                IsTrending = r.IsTrending,
                CategoryId = r.CategoryId,
                CategoryName = r.Category.Name,
                ChefId = r.ChefId,
                ChefName = r.Chef.FullName,
                CreatedAt = r.CreatedAt
            };
        }

        // GET: api/Recipes/chef/5
        [HttpGet("chef/{chefId}")]
        public async Task<ActionResult<IEnumerable<RecipeDto>>> GetRecipesByChef(int chefId)
        {
            var query = _context.Recipes
                .Include(r => r.Category)
                .Include(r => r.Chef)
                .Where(r => r.ChefId == chefId);

            var currentUserId = User.FindFirstValue(ClaimTypes.NameIdentifier);
            var role = User.FindFirstValue(ClaimTypes.Role);

            if (role != "Admin" && currentUserId != chefId.ToString())
            {
                query = query.Where(r => r.Status == RecipeStatus.Approved);
            }

            return await query.Select(r => new RecipeDto
            {
                Id = r.Id,
                Title = r.Title,
                Status = r.Status.ToString(),
                IsTrending = r.IsTrending,
                CategoryId = r.CategoryId,
                CategoryName = r.Category.Name,
                ChefId = r.ChefId,
                ChefName = r.Chef.FullName,
                CreatedAt = r.CreatedAt
            }).ToListAsync();
        }

        [Authorize(Roles = "Chef,Admin")]
        [HttpPost]
        public async Task<ActionResult<RecipeDto>> CreateRecipe([FromForm] CreateRecipeDto dto)
        {
            var userIdStr = User.FindFirstValue(ClaimTypes.NameIdentifier)!;
            var userId = int.Parse(userIdStr);
            var role = User.FindFirstValue(ClaimTypes.Role);

            var chefId = userId;
            string? imageUrl = dto.ImageUrl;

            if (dto.ImageFile != null && dto.ImageFile.Length > 0)
            {
                var fileName = Guid.NewGuid().ToString() + Path.GetExtension(dto.ImageFile.FileName);
                var filePath = Path.Combine(_environment.WebRootPath ?? "wwwroot", "uploads", "recipes", fileName);
                
                var directory = Path.GetDirectoryName(filePath);
                if (!Directory.Exists(directory)) Directory.CreateDirectory(directory!);

                using (var stream = new FileStream(filePath, FileMode.Create))
                {
                    await dto.ImageFile.CopyToAsync(stream);
                }
                imageUrl = $"/uploads/recipes/{fileName}";
            }

            var recipe = new Recipe
            {
                Title = dto.Title,
                Description = dto.Description,
                ImageUrl = imageUrl,
                CookTimeMinutes = dto.CookTimeMinutes,
                Servings = dto.Servings,
                Ingredients = dto.Ingredients,
                CookingSteps = dto.CookingSteps,
                CategoryId = dto.CategoryId,
                ChefId = chefId,
                Status = role == "Admin" ? RecipeStatus.Approved : RecipeStatus.Pending
            };

            _context.Recipes.Add(recipe);
            await _context.SaveChangesAsync();

            return CreatedAtAction(nameof(GetRecipe), new { id = recipe.Id }, null);
        }

        [Authorize(Roles = "Chef,Admin")]
        [HttpPut("{id:int}")]
        public async Task<IActionResult> UpdateRecipe(int id, [FromForm] CreateRecipeDto dto)
        {
            var userId = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);
            var role = User.FindFirstValue(ClaimTypes.Role);
            var recipe = await _context.Recipes.FindAsync(id);

            if (recipe == null) return NotFound();
            if (role != "Admin" && recipe.ChefId != userId) return Forbid();

            string? imageUrl = dto.ImageUrl;

            if (dto.ImageFile != null && dto.ImageFile.Length > 0)
            {
                var fileName = Guid.NewGuid().ToString() + Path.GetExtension(dto.ImageFile.FileName);
                var filePath = Path.Combine(_environment.WebRootPath ?? "wwwroot", "uploads", "recipes", fileName);
                
                var directory = Path.GetDirectoryName(filePath);
                if (!Directory.Exists(directory)) Directory.CreateDirectory(directory!);

                using (var stream = new FileStream(filePath, FileMode.Create))
                {
                    await dto.ImageFile.CopyToAsync(stream);
                }
                imageUrl = $"/uploads/recipes/{fileName}";
            }

            recipe.Title = dto.Title;
            recipe.Description = dto.Description;
            recipe.ImageUrl = imageUrl;
            recipe.CookTimeMinutes = dto.CookTimeMinutes;
            recipe.Servings = dto.Servings;
            recipe.Ingredients = dto.Ingredients;
            recipe.CookingSteps = dto.CookingSteps;
            recipe.CategoryId = dto.CategoryId;
            
            if (role != "Admin") 
            {
                recipe.Status = RecipeStatus.Pending; // Re-approval needed
            }

            await _context.SaveChangesAsync();
            return NoContent();
        }

        [Authorize(Roles = "Chef,Admin")]
        [HttpDelete("{id:int}")]
        public async Task<IActionResult> DeleteRecipe(int id)
        {
            var recipe = await _context.Recipes.FindAsync(id);
            if (recipe == null) return NotFound();

            var currentUserId = User.FindFirstValue(ClaimTypes.NameIdentifier);
            var role = User.FindFirstValue(ClaimTypes.Role);

            if (role != "Admin" && recipe.ChefId.ToString() != currentUserId)
                return Forbid();

            _context.Recipes.Remove(recipe);
            await _context.SaveChangesAsync();
            return NoContent();
        }

        [Authorize(Roles = "Admin")]
        [HttpPut("{id:int}/approve")]
        public async Task<IActionResult> ApproveRecipe(int id)
        {
            var recipe = await _context.Recipes.FindAsync(id);
            if (recipe == null) return NotFound();

            recipe.Status = RecipeStatus.Approved;
            await _context.SaveChangesAsync();
            return NoContent();
        }

        [Authorize(Roles = "Admin")]
        [HttpPut("{id:int}/reject")]
        public async Task<IActionResult> RejectRecipe(int id)
        {
            var recipe = await _context.Recipes.FindAsync(id);
            if (recipe == null) return NotFound();

            recipe.Status = RecipeStatus.Rejected;
            await _context.SaveChangesAsync();
            return NoContent();
        }
    }
}
