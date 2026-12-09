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
            new Book(
                "Clean Architecture",
                "Robert C. Martin",
                "9780134494166",
                2017,
                null,
                "/works/OL1968368W",
                "Software architecture and design principles.",
                Genre.Science,
                49.99m,
                10),

            new Book(
                "Domain Driven Design",
                "Eric Evans",
                "9780321125217",
                2003,
                null,
                "/works/OL45804W",
                "Tackling complexity in software.",
                Genre.Science,
                59.99m,
                5)
        };

        await context.Books.AddRangeAsync(books);

        await context.SaveChangesAsync();
    }
}