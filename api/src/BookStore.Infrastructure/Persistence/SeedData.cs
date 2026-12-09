using BookStore.Domain.Entities;
using BookStore.Domain.Enums;

namespace BookStore.Infrastructure.Persistence;

public static class SeedData
{
    public static async Task InitializeAsync(
        ApplicationDbContext context)
    {
        if (context.Books.Any())
        {
            return;
        }

        var books = new List<Book>
        {
            new(
                "Clean Architecture",
                "Robert C. Martin",
                Genre.Science,
                49.99m,
                10),

            new(
                "Domain Driven Design",
                "Eric Evans",
                Genre.Science,
                59.99m,
                5)
        };

        await context.Books.AddRangeAsync(books);

        await context.SaveChangesAsync();
    }
}