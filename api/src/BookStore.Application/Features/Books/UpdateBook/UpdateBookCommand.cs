using BookStore.Domain.Enums;

namespace BookStore.Application.Features.Books.UpdateBook;

public sealed record UpdateBookCommand(
    Guid Id,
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