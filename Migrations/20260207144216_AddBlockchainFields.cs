using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Web3DocumentVerifier.Migrations
{
    /// <inheritdoc />
    public partial class AddBlockchainFields : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "BlockchainTxHash",
                table: "DocumentHashes",
                type: "TEXT",
                nullable: true);

            migrationBuilder.AddColumn<bool>(
                name: "IsOnChain",
                table: "DocumentHashes",
                type: "INTEGER",
                nullable: false,
                defaultValue: false);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "BlockchainTxHash",
                table: "DocumentHashes");

            migrationBuilder.DropColumn(
                name: "IsOnChain",
                table: "DocumentHashes");
        }
    }
}
