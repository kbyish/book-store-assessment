namespace BookStore.Application.Features.Catalog.SearchCatalog;

public sealed record CatalogBookDto(
    string Title,
    string Author,
    string? Isbn,
    int? FirstPublishYear,
    string? CoverUrl,
    string OpenLibraryKey);