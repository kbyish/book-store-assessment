using System.Net.Http.Json;

using BookStore.Application.Contracts.External;
using BookStore.Application.Features.Catalog.SearchCatalog;

namespace BookStore.Infrastructure.External.OpenLibrary;

public sealed class OpenLibraryClient
    : IOpenLibraryClient
{
    private readonly HttpClient _httpClient;

    public OpenLibraryClient(
        HttpClient httpClient)
    {
        _httpClient = httpClient;
    }

    public async Task<IEnumerable<CatalogBookDto>>
        SearchAsync(
            string query,
            CancellationToken cancellationToken)
    {
        var response =
            await _httpClient.GetFromJsonAsync<
                OpenLibraryResponse>(
                $"search.json?q={query}",
                cancellationToken);

        if (response is null)
            return Enumerable.Empty<CatalogBookDto>();

        return response.Docs.Select(book =>
            new CatalogBookDto(
                book.Title,
                book.AuthorNames?.FirstOrDefault() ?? "",
                book.Isbn?.FirstOrDefault(),
                book.FirstPublishYear,
                book.CoverId is null
                    ? null
                    : $"https://covers.openlibrary.org/b/id/{book.CoverId}-M.jpg",
                book.Key));
    }
}