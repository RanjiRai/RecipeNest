using System.Text;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using RecipeNestAPI.Data;
using RecipeNestAPI.Models;
using RecipeNestAPI.Services;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

// Configure CORS for frontend
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowFrontend",
        policy =>
        {
            policy.WithOrigins("http://localhost:5173", "http://localhost:3000") // Common React/Vite ports
                  .AllowAnyHeader()
                  .AllowAnyMethod();
        });
});

// Configure Database
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseNpgsql(builder.Configuration.GetConnectionString("DefaultConnection")));

// Configure Services
builder.Services.AddScoped<IAuthService, AuthService>();

// Configure JWT Authentication
var jwtSettings = builder.Configuration.GetSection("JwtSettings");
var secretKey = jwtSettings["Secret"]!;

builder.Services.AddAuthentication(options =>
{
    options.DefaultAuthenticateScheme = JwtBearerDefaults.AuthenticationScheme;
    options.DefaultChallengeScheme = JwtBearerDefaults.AuthenticationScheme;
})
.AddJwtBearer(options =>
{
    options.TokenValidationParameters = new TokenValidationParameters
    {
        ValidateIssuer = true,
        ValidateAudience = true,
        ValidateLifetime = true,
        ValidateIssuerSigningKey = true,
        ValidIssuer = jwtSettings["Issuer"],
        ValidAudience = jwtSettings["Audience"],
        IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(secretKey))
    };
});

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseCors("AllowFrontend");
app.UseStaticFiles();
app.UseAuthentication();
app.UseAuthorization();

app.MapControllers();

// Seed Database
using (var scope = app.Services.CreateScope())
{
    var services = scope.ServiceProvider;
    var context = services.GetRequiredService<AppDbContext>();
    var authService = services.GetRequiredService<IAuthService>();
    
    try
    {
        context.Database.Migrate();

        // Seed Categories
        if (!context.Categories.Any())
        {
            context.Categories.AddRange(
                new Category { Name = "Italian", Slug = "italian" },
                new Category { Name = "Baking", Slug = "baking" },
                new Category { Name = "Healthy", Slug = "healthy" },
                new Category { Name = "Breakfast", Slug = "breakfast" },
                new Category { Name = "Dinner", Slug = "dinner" }
            );
            context.SaveChanges();
        }

        // Seed Users
        if (!context.Users.Any())
        {
            context.Users.AddRange(
                new User
                {
                    FullName = "Demo User",
                    Email = "user@recipenest.com",
                    PasswordHash = authService.HashPassword("Password123!"),
                    Role = Role.User
                },
                new User
                {
                    FullName = "Chef Gordon",
                    Email = "chef@recipenest.com",
                    PasswordHash = authService.HashPassword("Password123!"),
                    Role = Role.Chef
                },
                new User
                {
                    FullName = "Admin Alice",
                    Email = "admin@recipenest.com",
                    PasswordHash = authService.HashPassword("Password123!"),
                    Role = Role.Admin
                }
            );
            context.SaveChanges();
        }
    }
    catch (Exception ex)
    {
        var logger = services.GetRequiredService<ILogger<Program>>();
        logger.LogError(ex, "An error occurred while seeding the database.");
    }
}

app.Run();
