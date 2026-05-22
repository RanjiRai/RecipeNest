using System;

namespace RecipeNestAPI.DTOs
{
    public class FavoriteDto
    {
        public int Id { get; set; }
        public int RecipeId { get; set; }
        public string RecipeTitle { get; set; } = string.Empty;
        public string RecipeDescription { get; set; } = string.Empty;
        public string? RecipeImageUrl { get; set; }
        public int CookTimeMinutes { get; set; }
        public int Servings { get; set; }
        public string CategoryName { get; set; } = string.Empty;
        public DateTime CreatedAt { get; set; }
    }

    public class CreateFavoriteDto
    {
        public int RecipeId { get; set; }
    }
}
