namespace BookStore.Application.Features.Books.GetBooks;

public sealed record BookDto(
    Guid Id,
    string Title,
    string Author,
    string Genre,
    decimal? Price);