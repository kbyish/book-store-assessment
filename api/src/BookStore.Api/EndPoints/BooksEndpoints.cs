using BookStore.Application.Features.Books.CreateBook;
using BookStore.Application.Features.Books.GetBookById;
using BookStore.Application.Features.Books.GetBooks;
using BookStore.Application.Features.Books.UpdateBook;
using BookStore.Application.Features.Books.DeleteBook;


namespace BookStore.Api.Endpoints;

public static class BooksEndpoints
{
    public static RouteGroupBuilder MapBooksEndpoints(
        this IEndpointRouteBuilder app)
    {
        var group = app.MapGroup("/api/books");

        group.MapGet("/",
            async (
                GetBooksHandler handler,
                CancellationToken ct) =>
            {
                var result = await handler.HandleAsync( new GetBooksQuery(), ct);

                return Results.Ok(result);
            });

        group.MapGet("/{id:guid}",
            async (
                Guid id,
                GetBookByIdHandler handler,
                CancellationToken ct) =>
            {
                var result =
                    await handler.HandleAsync(
                        new GetBookByIdQuery(id),
                        ct);

                return Results.Ok(result);
            });


        group.MapPost("/",
            async (
                CreateBookCommand command,
                CreateBookHandler handler,
                CancellationToken ct) =>
            {
                var id =
                    await handler.HandleAsync(
                        command,
                        ct);

                return Results.Created(
                    $"/api/books/{id}",
                    id);
            });


        group.MapPut("/{id:guid}",
            async (
                Guid id,
                UpdateBookCommand command,
                UpdateBookHandler handler,
                CancellationToken ct) =>
            {
                if (id != command.Id)
                {
                    return Results.BadRequest();
                }

                await handler.HandleAsync(
                    command,
                    ct);

                return Results.NoContent();
            });

        
                group.MapDelete("/{id:guid}",
            async (
                Guid id,
                DeleteBookHandler handler,
                CancellationToken ct) =>
            {
                await handler.HandleAsync(
                    new DeleteBookCommand(id),
                    ct);

                return Results.NoContent();
            });

        return group;

    }
}