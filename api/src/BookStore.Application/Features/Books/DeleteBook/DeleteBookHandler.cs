using BookStore.Application.Contracts.Persistence;

namespace BookStore.Application.Features.Books.DeleteBook;

public sealed class DeleteBookHandler
{
    private readonly IBookRepository _repository;

    public DeleteBookHandler(
        IBookRepository repository)
    {
        _repository = repository;
    }

    public async Task HandleAsync(
        DeleteBookCommand command,
        CancellationToken cancellationToken)
    {
        var book =
            await _repository.GetByIdAsync(
                command.Id);

        if (book is null)
        {
            throw new KeyNotFoundException(
                $"Book '{command.Id}' was not found.");
        }

        await _repository.DeleteAsync(book);
    }
}