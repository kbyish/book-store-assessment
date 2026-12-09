using BookStore.Domain.Entities;
using BookStore.Domain.Enums;

using BookStore.Application.Contracts.Persistence;
using BookStore.Infrastructure.Persistence;

using Microsoft.EntityFrameworkCore;

namespace BookStore.Infrastructure.Repositories;

public sealed class BookRepository : IBookRepository
{
    private readonly ApplicationDbContext _dbContext;

    public BookRepository(
        ApplicationDbContext dbContext)
    {
        _dbContext = dbContext;
    }

    public async Task<Book?> GetByIdAsync(Guid id)
    {
        return await _dbContext.Books
            .AsNoTracking()
            .FirstOrDefaultAsync(x => x.Id == id);
    }

    public async Task<IReadOnlyList<Book>> GetAllAsync(
        Genre? genre = null,
        int page = 1,
        int pageSize = 10)
    {
        IQueryable<Book> query =
            _dbContext.Books.AsNoTracking();

        if (genre.HasValue)
        {
            query =
                query.Where(x =>
                    x.Genre == genre.Value);
        }

        return await query
            .OrderBy(x => x.Title)
            .Skip((page - 1) * pageSize)
            .Take(pageSize)
            .ToListAsync();
    }

    public async Task AddAsync(Book book)
    {
        await _dbContext.Books.AddAsync(book);

        await _dbContext.SaveChangesAsync();
    }

    public async Task UpdateAsync(Book book)
    {
        _dbContext.Books.Update(book);

        await _dbContext.SaveChangesAsync();
    }

    public async Task DeleteAsync(Book book)
    {
        _dbContext.Books.Remove(book);

        await _dbContext.SaveChangesAsync();
    }

    public async Task<bool> ExistsAsync(
        string? isbn,
        string openLibraryKey)
    {
        return await _dbContext.Books
            .AnyAsync(x =>
                x.Isbn == isbn ||
                x.OpenLibraryKey == openLibraryKey);
    }
}