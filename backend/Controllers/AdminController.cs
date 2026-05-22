using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using RecipeNestAPI.Data;
using RecipeNestAPI.DTOs;
using RecipeNestAPI.Models;

namespace RecipeNestAPI.Controllers
{
    [Authorize(Roles = "Admin")]
    [Route("api/[controller]")]
    [ApiController]
    public class AdminController : ControllerBase
    {
        private readonly AppDbContext _context;

        public AdminController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet("dashboard")]
        public async Task<ActionResult<object>> GetDashboardStats()
        {
            var totalUsers = await _context.Users.CountAsync(u => u.Role == Role.User);
            var totalChefs = await _context.Users.CountAsync(u => u.Role == Role.Chef);
            var totalRecipes = await _context.Recipes.CountAsync();
            var pendingApprovals = await _context.Recipes.CountAsync(r => r.Status == RecipeStatus.Pending);
            
            var avgRating = 0.0;
            if (await _context.Reviews.AnyAsync())
            {
                avgRating = await _context.Reviews.AverageAsync(r => r.Rating);
            }

            return Ok(new
            {
                totalUsers,
                totalChefs,
                totalRecipes,
                pendingApprovals,
                averageRating = Math.Round(avgRating, 1)
            });
        }

        [HttpGet("pending-recipes")]
        public async Task<ActionResult<IEnumerable<RecipeDto>>> GetPendingRecipes()
        {
            return await _context.Recipes
                .Where(r => r.Status == RecipeStatus.Pending)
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
                    IsTrending = r.IsTrending,
                    CategoryId = r.CategoryId,
                    CategoryName = r.Category.Name,
                    ChefId = r.ChefId,
                    ChefName = r.Chef.FullName,
                    CreatedAt = r.CreatedAt
                }).ToListAsync();
        }

        [HttpGet("all-recipes")]
        public async Task<ActionResult<IEnumerable<RecipeDto>>> GetAllRecipes()
        {
            return await _context.Recipes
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
                    IsTrending = r.IsTrending,
                    CategoryId = r.CategoryId,
                    CategoryName = r.Category.Name,
                    ChefId = r.ChefId,
                    ChefName = r.Chef.FullName,
                    CreatedAt = r.CreatedAt
                }).ToListAsync();
        }

        [HttpGet("all-users")]
        public async Task<ActionResult<IEnumerable<UserDto>>> GetAllUsers()
        {
            return await _context.Users
                .OrderBy(u => u.Role)
                .ThenBy(u => u.FullName)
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
        [HttpPut("recipes/{id:int}/toggle-trending")]
        public async Task<IActionResult> ToggleTrending(int id)
        {
            var recipe = await _context.Recipes.FindAsync(id);
            if (recipe == null) return NotFound();

            recipe.IsTrending = !recipe.IsTrending;
            await _context.SaveChangesAsync();

            return Ok(new { isTrending = recipe.IsTrending });
        }
    }
}
