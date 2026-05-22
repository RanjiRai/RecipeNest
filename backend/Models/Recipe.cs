using System;
using System.Collections.Generic;

namespace RecipeNestAPI.Models
{
    public class Recipe
    {
        public int Id { get; set; }
        public string Title { get; set; } = string.Empty;
        public string Description { get; set; } = string.Empty;
        public string? ImageUrl { get; set; }
        public int CookTimeMinutes { get; set; }
        public int Servings { get; set; }
        public string Ingredients { get; set; } = string.Empty;
        public string CookingSteps { get; set; } = string.Empty;
        public RecipeStatus Status { get; set; } = RecipeStatus.Pending;
        public bool IsTrending { get; set; } = false;
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        // Foreign keys
        public int CategoryId { get; set; }
        public int ChefId { get; set; }

        // Navigation properties
        public Category Category { get; set; } = null!;
        public User Chef { get; set; } = null!;
        public ICollection<Review> Reviews { get; set; } = new List<Review>();
        public ICollection<Favorite> Favorites { get; set; } = new List<Favorite>();
    }
}
