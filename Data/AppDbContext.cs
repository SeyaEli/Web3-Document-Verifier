using Microsoft.EntityFrameworkCore;
using Web3DocumentVerifier.Models;

namespace Web3DocumentVerifier.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) 
            : base(options) { }

        public DbSet<DocumentHash> DocumentHashes { get; set; }
        public DbSet<User> Users { get; set; }
    }
}
