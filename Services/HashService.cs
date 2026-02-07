using System.Security.Cryptography;

namespace Web3DocumentVerifier.Services
{
    public class HashService
    {
        public string ComputeSHA256(Stream fileStream)
        {
            using var sha256 = SHA256.Create();
            var hashBytes = sha256.ComputeHash(fileStream);
            return Convert.ToHexString(hashBytes);
        }
    }
}
