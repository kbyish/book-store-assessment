namespace BookStore.Application.Common.Validation;

public static class Guard
{
    public static void AgainstNullOrEmpty(
        string value,
        string fieldName)
    {
        if (string.IsNullOrWhiteSpace(value))
        {
            throw new ArgumentException(
                $"{fieldName} is required.");
        }
    }
}