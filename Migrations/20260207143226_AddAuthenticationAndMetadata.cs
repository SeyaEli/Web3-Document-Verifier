using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Web3DocumentVerifier.Migrations
{
    /// <inheritdoc />
    public partial class AddAuthenticationAndMetadata : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "FileName",
                table: "DocumentHashes",
                type: "TEXT",
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<long>(
                name: "FileSize",
                table: "DocumentHashes",
                type: "INTEGER",
                nullable: false,
                defaultValue: 0L);

            migrationBuilder.AddColumn<string>(
                name: "FileType",
                table: "DocumentHashes",
                type: "TEXT",
                nullable: true);

            migrationBuilder.AddColumn<int>(
                name: "UserId",
                table: "DocumentHashes",
                type: "INTEGER",
                nullable: false,
                defaultValue: 0);

            migrationBuilder.CreateTable(
                name: "Users",
                columns: table => new
                {
                    Id = table.Column<int>(type: "INTEGER", nullable: false)
                        .Annotation("Sqlite:Autoincrement", true),
                    Username = table.Column<string>(type: "TEXT", nullable: false),
                    PasswordHash = table.Column<string>(type: "TEXT", nullable: false),
                    CreatedAt = table.Column<DateTime>(type: "TEXT", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Users", x => x.Id);
                });

            migrationBuilder.CreateIndex(
                name: "IX_DocumentHashes_UserId",
                table: "DocumentHashes",
                column: "UserId");

            migrationBuilder.AddForeignKey(
                name: "FK_DocumentHashes_Users_UserId",
                table: "DocumentHashes",
                column: "UserId",
                principalTable: "Users",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_DocumentHashes_Users_UserId",
                table: "DocumentHashes");

            migrationBuilder.DropTable(
                name: "Users");

            migrationBuilder.DropIndex(
                name: "IX_DocumentHashes_UserId",
                table: "DocumentHashes");

            migrationBuilder.DropColumn(
                name: "FileName",
                table: "DocumentHashes");

            migrationBuilder.DropColumn(
                name: "FileSize",
                table: "DocumentHashes");

            migrationBuilder.DropColumn(
                name: "FileType",
                table: "DocumentHashes");

            migrationBuilder.DropColumn(
                name: "UserId",
                table: "DocumentHashes");
        }
    }
}
