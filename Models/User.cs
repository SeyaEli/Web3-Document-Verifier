using System.ComponentModel.DataAnnotations;

namespace Web3DocumentVerifier.Models
{
    public class User
    {
        [Key]
        public int Id { get; set; }

        [Required]
        public string Username { get; set; } = string.Empty;

        [Required]
        public string PasswordHash { get; set; } = string.Empty;

        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        public ICollection<DocumentHash> Documents { get; set; } = new List<DocumentHash>();
    }
}
