using System.ComponentModel.DataAnnotations;

namespace Web3DocumentVerifier.Models
{
    public class DocumentHash
    {
        [Key]
        public int Id { get; set; }

        [Required]
        public string Hash { get; set; } = string.Empty;

        [Required]
        public string FileName { get; set; } = string.Empty;

        public string? FileType { get; set; }

        public long FileSize { get; set; }

        public int UserId { get; set; }
        public User User { get; set; } = null!;

        public string? BlockchainTxHash { get; set; }
        public bool IsOnChain { get; set; } = false;

        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    }
}
