using BookStore.Application.Features.Catalog.SearchCatalog;

namespace BookStore.Api.Endpoints;

public static class CatalogEndpoints
{
    public static RouteGroupBuilder MapCatalogEndpoints(
        this IEndpointRouteBuilder app)
    {
        var group = app.MapGroup("/api/catalog")
            .WithTags("Catalog");

        group.MapGet("/search",
            async (
                string query,
                SearchCatalogHandler handler,
                CancellationToken ct) =>
            {
                var result =
                    await handler.HandleAsync(
                        new SearchCatalogQuery(query),
                        ct);

                return Results.Ok(result);
            });

        return group;
    }
}