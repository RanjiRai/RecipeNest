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
    public class FavoritesController : ControllerBase
    {
        private readonly AppDbContext _context;

        public FavoritesController(AppDbContext context)
        {
            _context = context;
        }

        [Authorize]
        [HttpGet("user/{userId}")]
        public async Task<ActionResult<IEnumerable<FavoriteDto>>> GetFavoritesByUser(int userId)
        {
            var currentUserId = User.FindFirstValue(ClaimTypes.NameIdentifier);
            if (currentUserId != userId.ToString()) return Forbid();

            return await _context.Favorites
                .Where(f => f.UserId == userId)
                .Include(f => f.Recipe)
                .ThenInclude(r => r.Category)
                .Select(f => new FavoriteDto
                {
                    Id = f.Id,
                    RecipeId = f.RecipeId,
                    RecipeTitle = f.Recipe.Title,
                    RecipeDescription = f.Recipe.Description,
                    RecipeImageUrl = f.Recipe.ImageUrl,
                    CookTimeMinutes = f.Recipe.CookTimeMinutes,
                    Servings = f.Recipe.Servings,
                    CategoryName = f.Recipe.Category.Name,
                    CreatedAt = f.CreatedAt
                }).ToListAsync();
        }

        [Authorize]
        [HttpPost]
        public async Task<ActionResult<object>> CreateFavorite(CreateFavoriteDto dto)
        {
            var userId = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);

            if (await _context.Favorites.AnyAsync(f => f.UserId == userId && f.RecipeId == dto.RecipeId))
                return BadRequest(new { message = "Recipe already favorited." });

            var favorite = new Favorite
            {
                UserId = userId,
                RecipeId = dto.RecipeId
            };

            _context.Favorites.Add(favorite);
            await _context.SaveChangesAsync();

            return Ok(new { id = favorite.Id, favorited = true });
        }

        [Authorize]
        [HttpPost("toggle")]
        public async Task<IActionResult> ToggleFavorite(CreateFavoriteDto dto)
        {
            var userId = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);
            var existing = await _context.Favorites
                .FirstOrDefaultAsync(f => f.UserId == userId && f.RecipeId == dto.RecipeId);

            if (existing != null)
            {
                _context.Favorites.Remove(existing);
                await _context.SaveChangesAsync();
                return Ok(new { favorited = false });
            }
            else
            {
                var favorite = new Favorite
                {
                    UserId = userId,
                    RecipeId = dto.RecipeId
                };
                _context.Favorites.Add(favorite);
                await _context.SaveChangesAsync();
                return Ok(new { favorited = true });
            }
        }

        [Authorize]
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteFavorite(int id)
        {
            var userId = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);
            var favorite = await _context.Favorites.FindAsync(id);
            
            if (favorite == null) return NotFound();
            if (favorite.UserId != userId) return Forbid();

            _context.Favorites.Remove(favorite);
            await _context.SaveChangesAsync();

            return NoContent();
        }
    }
}
