using System.Text.Json.Serialization;

namespace BookStore.Infrastructure.External.OpenLibrary;

public sealed class OpenLibraryResponse
{
    [JsonPropertyName("docs")]
    public List<OpenLibraryBook> Docs { get; set; } = [];
}