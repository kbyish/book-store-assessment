# book-store-assessment 

Assessment solution built with:
 
- .NET 10
- Angular 21
- SQLite
- Clean Architecture
- CQRS
- Repository Pattern
- Vertical Slice Architecture
- PrimeNG 21
- TailwindCSS
 
## Architecture
 
```text
Domain
Application
Infrastructure
API
```
 
## Current Status
 
✅ Solution Structure Created
Commands

 --  add package to  Infrastructure project:

    dotnet add package Microsoft.EntityFrameworkCore.Sqlite --version "10.*" 
    dotnet add package Microsoft.EntityFrameworkCore.Design --version "10.0.*"




 --  add package to Application , Infrastructure projects
    dotnet add package Microsoft.Extensions.DependencyInjection
    
 

-- add package to Infrastructure project
    dotnet add package Microsoft.Extensions.Http


-- add dotnet-ef tool  Globally
    dotnet tool install --global dotnet-ef

-- Create migration  at : book-store-assessment\api run below command 
   --1 first run this 
    dotnet ef migrations add InitialCreate   --project src\BookStore.Infrastructure    --startup-project src\BookStore.Api
    
    2- after you run 1 suceessfully then ruun 2
    dotnet ef database update --project src\BookStore.Infrastructure --startup-project src\BookStore.Api

IOpenLibraryClient.cs	Application	Contract/abstraction
OpenLibraryClient.cs	Infrastructure	Implementation of contract
OpenLibraryBook.cs	Infrastructure	External API model
OpenLibraryResponse.cs	Infrastructure	External API model
CatalogBookDto.cs	Application	Use-case response DTO
SearchCatalogHandler.cs	Application	Business use case


## Angular commands 
    ng new web --style=css --ssr=false --routing=false --skip-git

    npm install primeng@^21.0.0 @primeuix/themes@^2.0.2 primeicons tailwindcss-primeui
