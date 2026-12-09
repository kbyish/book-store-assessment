using BookStore.Application.Features.Catalog.SearchCatalog;

namespace BookStore.Application.Contracts.External;

public interface IOpenLibraryClient
{
    Task<IEnumerable<CatalogBookDto>> SearchAsync(
        string query,
        CancellationToken cancellationToken);
}