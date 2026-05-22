using System;
using RecipeNestAPI.Models;

namespace RecipeNestAPI.DTOs
{
    public class RecipeDto
    {
        public int Id { get; set; }
        public string Title { get; set; } = string.Empty;
        public string Description { get; set; } = string.Empty;
        public string? ImageUrl { get; set; }
        public int CookTimeMinutes { get; set; }
        public int Servings { get; set; }
        public string Ingredients { get; set; } = string.Empty;
        public string CookingSteps { get; set; } = string.Empty;
        public string Status { get; set; } = string.Empty;
        public bool IsTrending { get; set; }
        public int CategoryId { get; set; }
        public string CategoryName { get; set; } = string.Empty;
        public string CategorySlug { get; set; } = string.Empty;
        public int ChefId { get; set; }
        public string ChefName { get; set; } = string.Empty;
        public DateTime CreatedAt { get; set; }
    }

    public class CreateRecipeDto
    {
        public string Title { get; set; } = string.Empty;
        public string Description { get; set; } = string.Empty;
        public string? ImageUrl { get; set; }
        public Microsoft.AspNetCore.Http.IFormFile? ImageFile { get; set; }
        public int CookTimeMinutes { get; set; }
        public int Servings { get; set; }
        public string Ingredients { get; set; } = string.Empty;
        public string CookingSteps { get; set; } = string.Empty;
        public int CategoryId { get; set; }
    }
}
