using BookStore.Domain.Entities;

public interface IBookRepository
{
    Task<Book?> GetByIdAsync(Guid id);

    Task<IReadOnlyList<Book>> GetAllAsync();

    Task AddAsync(Book book);

    Task UpdateAsync(Book book);

    Task DeleteAsync(Book book);
}