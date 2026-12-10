using BookStore.Api.Endpoints;
using BookStore.Application;
using BookStore.Infrastructure;

var builder = WebApplication.CreateBuilder(args);

// Services
builder.Services.AddApplication();
builder.Services.AddInfrastructure(builder.Configuration);


builder.Services.AddEndpointsApiExplorer();

//  Register the CORS policy
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAngularClient", policy =>
    {
        policy
            .WithOrigins("http://localhost:4200")
            .AllowAnyHeader()
            .AllowAnyMethod();
    });
});


var app = builder.Build();

app.UseHttpsRedirection();

// Apply CORS BEFORE routing/endpoints (and before UseAuthorization if used)
app.UseCors("AllowAngularClient");

// Endpoints
app.MapBooksEndpoints();
app.MapCatalogEndpoints();




app.Run();
