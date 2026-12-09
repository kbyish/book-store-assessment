using BookStore.Application.Features.Books.GetBookById;
using BookStore.Application.Features.Books.GetBooks;

//using BookStore.Application.Features.Books.CreateBook;
//using BookStore.Application.Features.Books.DeleteBook;
//using BookStore.Application.Features.Books.UpdateBook;
using BookStore.Application.Features.Catalog.SearchCatalog;

using Microsoft.Extensions.DependencyInjection;

namespace BookStore.Application;

public static class DependencyInjection
{
    public static IServiceCollection AddApplication(
        this IServiceCollection services)
    {

        services.AddScoped<GetBookByIdHandler>();
        services.AddScoped<GetBooksHandler>();

  //      services.AddScoped<CreateBookHandler>();
   //     services.AddScoped<UpdateBookHandler>();
    //    services.AddScoped<DeleteBookHandler>();

        services.AddScoped<SearchCatalogHandler>();

        return services;
    }
}