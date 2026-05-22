using System;

namespace RecipeNestAPI.Models
{
    public class Review
    {
        public int Id { get; set; }
        public int Rating { get; set; }
        public string Comment { get; set; } = string.Empty;
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        // Foreign keys
        public int RecipeId { get; set; }
        public int UserId { get; set; }

        // Navigation properties
        public Recipe Recipe { get; set; } = null!;
        public User User { get; set; } = null!;
    }
}
