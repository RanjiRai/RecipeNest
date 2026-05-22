using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace RecipeNestAPI.Migrations
{
    /// <inheritdoc />
    public partial class AddIsTrendingToRecipe : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<bool>(
                name: "IsTrending",
                table: "Recipes",
                type: "boolean",
                nullable: false,
                defaultValue: false);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "IsTrending",
                table: "Recipes");
        }
    }
}
