using BookStore.Application.Common.Validation;
using BookStore.Application.Contracts.Persistence;

namespace BookStore.Application.Features.Books.UpdateBook;

public sealed class UpdateBookHandler
{
    private readonly IBookRepository _repository;

    public UpdateBookHandler(IBookRepository repository)
    {
        _repository = repository;
    }

    public async Task HandleAsync(
        Guid id,
        UpdateBookCommand command,
        CancellationToken cancellationToken
    )
    {
        Guard.AgainstNullOrEmpty(command.Title, nameof(command.Title));
        Guard.AgainstNullOrEmpty(command.Author, nameof(command.Author));

        var book = await _repository.GetByIdAsync(id);

        if (book is null)
        {
            throw new KeyNotFoundException($"Book '{id}' was not found.");
        }

        book.Update(
            command.Title,
            command.Author,
            command.Isbn,
            command.PublishedYear,
            command.CoverUrl,
            command.OpenLibraryKey,
            command.Description,
            command.Genre,
            command.Price,
            command.Stock
        );

        await _repository.UpdateAsync(book);
    }
}
