using System;

namespace RecipeNestAPI.Models
{
    public class Favorite
    {
        public int Id { get; set; }
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        // Foreign keys
        public int UserId { get; set; }
        public int RecipeId { get; set; }

        // Navigation properties
        public User User { get; set; } = null!;
        public Recipe Recipe { get; set; } = null!;
    }
}
