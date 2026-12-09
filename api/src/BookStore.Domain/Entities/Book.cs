using BookStore.Domain.Common;
using BookStore.Domain.Enums;

namespace BookStore.Domain.Entities;

public class Book : BaseEntity
{
    public string Title { get; private set; } = null!;

    public string Author { get; private set; } = null!;

    public string? Isbn { get; private set; }

    public int PublishedYear { get; private set; }

    public string? CoverUrl { get; private set; }

    public string OpenLibraryKey { get; private set; } = null!;

    public string Description { get; private set; } = null!;

    public Genre Genre { get; private set; }

    public decimal Price { get; private set; }

    public int Stock { get; private set; }

    private Book()
    {
    }

    public Book(
        string title,
        string author,
        string? isbn,
        int publishedYear,
        string? coverUrl,
        string openLibraryKey,
        string description,
        Genre genre,
        decimal price,
        int stock)
    {
        Id = Guid.NewGuid();

        Title = title;
        Author = author;

        Isbn = isbn;
        PublishedYear = publishedYear;
        CoverUrl = coverUrl;

        OpenLibraryKey = openLibraryKey;
        Description = description;

        Genre = genre;
        Price = price;
        Stock = stock;
    }

    public void Update(
        string title,
        string author,
        string? isbn,
        int publishedYear,
        string? coverUrl,
        string openLibraryKey,
        string description,
        Genre genre,
        decimal price,
        int stock)
    {
        Title = title;
        Author = author;

        Isbn = isbn;
        PublishedYear = publishedYear;
        CoverUrl = coverUrl;

        OpenLibraryKey = openLibraryKey;
        Description = description;

        Genre = genre;
        Price = price;
        Stock = stock;
    }
}