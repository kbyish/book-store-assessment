using BookStore.Application.Contracts.External;
using BookStore.Application.Contracts.Persistence;
using BookStore.Infrastructure.External.OpenLibrary;
using BookStore.Infrastructure.Persistence;
using BookStore.Infrastructure.Repositories;

using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;

namespace BookStore.Infrastructure;

public static class DependencyInjection
{
    public static IServiceCollection AddInfrastructure(
        this IServiceCollection services,
        IConfiguration configuration)
    {
        services.AddDbContext<ApplicationDbContext>(options =>
            options.UseSqlite(
                configuration.GetConnectionString("DefaultConnection")));

        services.AddScoped<
            IBookRepository,
            BookRepository>();

        services.AddHttpClient<
            IOpenLibraryClient,
            OpenLibraryClient>(client =>
        {
            client.BaseAddress =
                new Uri("https://openlibrary.org/");
        });

        return services;
    }
}