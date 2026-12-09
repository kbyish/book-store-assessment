using BookStore.Application.Contracts.External;

namespace BookStore.Application.Features.Catalog.SearchCatalog;

public sealed class SearchCatalogHandler
{
    private readonly IOpenLibraryClient _openLibraryClient;

    public SearchCatalogHandler(
        IOpenLibraryClient openLibraryClient)
    {
        _openLibraryClient = openLibraryClient;
    }

    public async Task<List<CatalogBookDto>> HandleAsync(
        SearchCatalogQuery query,
        CancellationToken cancellationToken)
    {
        var books =
            await _openLibraryClient.SearchAsync(
                query.Query,
                cancellationToken);

        return books.ToList();
    }
}