using BookStore.Application.Common.Validation;
using BookStore.Application.Contracts.Persistence;
using BookStore.Domain.Entities;

namespace BookStore.Application.Features.Books.CreateBook;

public sealed class CreateBookHandler
{
    private readonly IBookRepository _repository;

    public CreateBookHandler(
        IBookRepository repository)
    {
        _repository = repository;
    }

    public async Task<Guid> HandleAsync(
        CreateBookCommand command,
        CancellationToken cancellationToken)
    {
        Guard.AgainstNullOrEmpty(
            command.Title,
            nameof(command.Title));

        Guard.AgainstNullOrEmpty(
            command.Author,
            nameof(command.Author));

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

        Guard.AgainstNullOrEmpty(
            command.OpenLibraryKey,
            nameof(command.OpenLibraryKey));

        Guard.AgainstNullOrEmpty(
            command.Description,
            nameof(command.Description));

        var book = new Book(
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

        await _repository.AddAsync(book);

        return book.Id;
    }
}