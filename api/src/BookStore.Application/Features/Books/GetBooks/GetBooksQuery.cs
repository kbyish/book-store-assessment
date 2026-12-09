using BookStore.Domain.Enums;

namespace BookStore.Application.Features.Books.GetBooks;

public sealed record GetBooksQuery(
    Genre? Genre = null,
    int Page = 1,
    int PageSize = 10);