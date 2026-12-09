using BookStore.Domain.Entities;
using Microsoft.EntityFrameworkCore;

public class BookRepository : IBookRepository
{
    private readonly ApplicationDbContext _db;

    public BookRepository(
        ApplicationDbContext db)
    {
        _db = db;
    }

    public async Task<Book?> GetByIdAsync(Guid id)
    {
        return await _db.Books.FindAsync(id);
    }

    public async Task<IReadOnlyList<Book>> GetAllAsync()
    {
        return await _db.Books.ToListAsync();
    }

    public async Task AddAsync(Book book)
    {
        await _db.Books.AddAsync(book);
        await _db.SaveChangesAsync();
    }

    public async Task UpdateAsync(Book book)
    {
        _db.Books.Update(book);
        await _db.SaveChangesAsync();
    }

    public async Task DeleteAsync(Book book)
    {
        _db.Books.Remove(book);
        await _db.SaveChangesAsync();
    }
}