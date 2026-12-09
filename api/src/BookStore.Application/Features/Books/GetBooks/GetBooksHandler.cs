using BookStore.Application.Contracts.Persistence;

namespace BookStore.Application.Features.Books.GetBooks;

public sealed class GetBooksHandler
{
    private readonly IBookRepository _repository;

    public GetBooksHandler(
        IBookRepository repository)
    {
        _repository = repository;
    }

    public async Task<List<BookDto>> HandleAsync(
        GetBooksQuery query,
        CancellationToken cancellationToken)
    {
        var books =
            await _repository.GetAllAsync(
                query.Genre,
                query.Page,
                query.PageSize);

        return books
            .Select(book =>
                new BookDto(
                    book.Id,
                    book.Title,
                    book.Author,
                    book.Genre.ToString(),
                    book.Price))
            .ToList();
    }
}