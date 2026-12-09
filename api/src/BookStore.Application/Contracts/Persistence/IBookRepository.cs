using BookStore.Domain.Entities;
using BookStore.Domain.Enums;

namespace BookStore.Application.Contracts.Persistence;

public interface IBookRepository
{
    Task<Book?> GetByIdAsync(Guid id);

    Task<IReadOnlyList<Book>> GetAllAsync(
        Genre? genre = null,
        int page = 1,
        int pageSize = 10);


    Task AddAsync(Book book);

    Task UpdateAsync(Book book);

    Task DeleteAsync(Book book);

    Task<bool> ExistsAsync(
        string? isbn,
        string openLibraryKey);
}