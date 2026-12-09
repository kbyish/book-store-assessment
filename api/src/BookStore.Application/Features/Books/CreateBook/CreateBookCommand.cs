using BookStore.Domain.Enums;

namespace BookStore.Application.Features.Books.CreateBook;

public sealed record CreateBookCommand(
    string Title,
    string Author,
    string? Isbn,
    int PublishedYear,
    string? CoverUrl,
    string OpenLibraryKey,
    string Description,
    Genre Genre,
    decimal Price,
    int Stock);