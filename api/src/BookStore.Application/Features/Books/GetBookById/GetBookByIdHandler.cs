
using BookStore.Application.Contracts.Persistence;
namespace BookStore.Application.Features.Books.GetBookById;

public sealed class GetBookByIdHandler
{
    private readonly IBookRepository _repository;

    public GetBookByIdHandler(
        IBookRepository repository)
    {
        _repository = repository;
    }

    public async Task<BookDetailsDto> HandleAsync(
        GetBookByIdQuery query,
        CancellationToken cancellationToken)
    {
        var book =
            await _repository.GetByIdAsync(query.Id);

        if (book is null)
            throw new KeyNotFoundException(
                $"Book {query.Id} was not found.");

        return new BookDetailsDto(
            book.Id,
            book.Title,
            book.Author,
            book.Isbn,
            book.PublishedYear,
            book.CoverUrl,
            book.OpenLibraryKey,
            book.Description,
            book.Genre.ToString(),
            book.Price,
            book.Stock);
    }
}