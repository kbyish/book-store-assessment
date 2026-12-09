using BookStore.Application.Common.Validation;
using BookStore.Application.Contracts.Persistence;

namespace BookStore.Application.Features.Books.UpdateBook;

public sealed class UpdateBookHandler
{
    private readonly IBookRepository _repository;

    public UpdateBookHandler(
        IBookRepository repository)
    {
        _repository = repository;
    }

    public async Task HandleAsync(
        UpdateBookCommand command,
        CancellationToken cancellationToken)
    {
        Guard.AgainstNullOrEmpty(
            command.Title,
            nameof(command.Title));

        Guard.AgainstNullOrEmpty(
            command.Author,
            nameof(command.Author));

        Guard.AgainstNullOrEmpty(
            command.OpenLibraryKey,
            nameof(command.OpenLibraryKey));

        Guard.AgainstNullOrEmpty(
            command.Description,
            nameof(command.Description));

        if (command.Price <= 0)
        {
            throw new ArgumentException(
                "Price must be greater than zero.");
        }

        if (command.Stock < 0)
        {
            throw new ArgumentException(
                "Stock cannot be negative.");
        }

        var book =
            await _repository.GetByIdAsync(
                command.Id);

        if (book is null)
        {
            throw new KeyNotFoundException(
                $"Book '{command.Id}' was not found.");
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
            command.Stock);

        await _repository.UpdateAsync(book);
    }
}