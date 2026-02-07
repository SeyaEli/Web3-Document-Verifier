using System.Collections.Generic;

namespace Web3DocumentVerifier.Storage
{
    public static class DocumentHashStore
    {
        private static readonly HashSet<string> _hashes = new();

        public static void Add(string hash) => _hashes.Add(hash);

        public static bool Exists(string hash) => _hashes.Contains(hash);
    }
}
