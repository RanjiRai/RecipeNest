using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Security.Claims;
using RecipeNestAPI.Data;
using RecipeNestAPI.DTOs;

namespace RecipeNestAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ChefsController : ControllerBase
    {
        private readonly AppDbContext _context;

        public ChefsController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<UserDto>>> GetChefs()
        {
            return await _context.Users
                .Where(u => u.Role == Models.Role.Chef)
                .Select(u => new UserDto
                {
                    Id = u.Id,
                    FullName = u.FullName,
                    Email = u.Email,
                    Role = u.Role.ToString(),
                    ProfileImageUrl = u.ProfileImageUrl,
                    Bio = u.Bio,
                    CreatedAt = u.CreatedAt
                }).ToListAsync();
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<UserDto>> GetChef(int id)
        {
            var u = await _context.Users.FirstOrDefaultAsync(u => u.Id == id && u.Role == Models.Role.Chef);
            if (u == null) return NotFound();

            return new UserDto
            {
                Id = u.Id,
                FullName = u.FullName,
                Email = u.Email,
                Role = u.Role.ToString(),
                ProfileImageUrl = u.ProfileImageUrl,
                Bio = u.Bio,
                CreatedAt = u.CreatedAt
            };
        }

        // Public endpoint: returns only Approved recipes for a chef profile page
        [HttpGet("{id}/recipes")]
        public async Task<ActionResult<IEnumerable<RecipeDto>>> GetChefRecipes(int id)
        {
            return await _context.Recipes
                .Where(r => r.ChefId == id && r.Status == Models.RecipeStatus.Approved)
                .Include(r => r.Category)
                .Include(r => r.Chef)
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
                    CategoryId = r.CategoryId,
                    CategoryName = r.Category.Name,
                    ChefId = r.ChefId,
                    ChefName = r.Chef.FullName,
                    CreatedAt = r.CreatedAt
                }).ToListAsync();
        }

        // Authenticated: chef sees ALL their own recipes (pending, approved, rejected)
        [Authorize(Roles = "Chef,Admin")]
        [HttpGet("{id}/my-recipes")]
        public async Task<ActionResult<IEnumerable<RecipeDto>>> GetMyChefRecipes(int id)
        {
            var currentUserId = User.FindFirstValue(ClaimTypes.NameIdentifier);
            var role = User.FindFirstValue(ClaimTypes.Role);

            // Only the chef themselves or an admin can see all statuses
            if (role != "Admin" && currentUserId != id.ToString())
                return Forbid();

            return await _context.Recipes
                .Where(r => r.ChefId == id)
                .Include(r => r.Category)
                .Include(r => r.Chef)
                .OrderByDescending(r => r.CreatedAt)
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
                    CategoryId = r.CategoryId,
                    CategoryName = r.Category.Name,
                    ChefId = r.ChefId,
                    ChefName = r.Chef.FullName,
                    CreatedAt = r.CreatedAt
                }).ToListAsync();
        }
    }
}
