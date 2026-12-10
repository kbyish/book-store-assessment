namespace BookStore.Application.Features.Books.GetBookById;

public sealed record BookDetailsDto(
    Guid Id,
    string Title,
    string Author,
    string? Isbn,
    int PublishedYear,
    string? CoverUrl,
    string OpenLibraryKey,
    string Description,
    string Genre,
    decimal? Price,
    int Stock);