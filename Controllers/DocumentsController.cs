using Microsoft.AspNetCore.Mvc;
using Web3DocumentVerifier.DTOs;
using Web3DocumentVerifier.Services;
using Web3DocumentVerifier.Data;
using Web3DocumentVerifier.Models;
using Microsoft.EntityFrameworkCore;
using Microsoft.AspNetCore.Authorization;
using System.Security.Claims;

namespace Web3DocumentVerifier.Controllers
{
    [ApiController]
    [Route("api/documents")]
    [Authorize]
    public class DocumentsController : ControllerBase
    {
        [HttpPost("upload")]
        public async Task<IActionResult> Upload(
            [FromForm] UploadDocumentRequest request,
            [FromServices] HashService hashService,
            [FromServices] BlockchainService blockchainService,
            [FromServices] AppDbContext db)
        {
            if (request.File == null || request.File.Length == 0)
                return BadRequest("No file uploaded");

            var userId = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);

            using var stream = request.File.OpenReadStream();
            var hash = hashService.ComputeSHA256(stream);

            var docHash = new DocumentHash 
            { 
                Hash = hash,
                FileName = request.File.FileName,
                FileType = request.File.ContentType,
                FileSize = request.File.Length,
                UserId = userId
            };
            
            db.DocumentHashes.Add(docHash);
            await db.SaveChangesAsync();

            var response = new
            {
                message = "Document registered successfully",
                hash,
                fileName = docHash.FileName,
                fileSize = docHash.FileSize,
                createdAt = docHash.CreatedAt,
                blockchainEnabled = blockchainService.IsConfigured()
            };

            return Ok(response);
        }

        [HttpPost("verify")]
        public async Task<IActionResult> Verify(
            [FromForm] UploadDocumentRequest request,
            [FromServices] HashService hashService,
            [FromServices] BlockchainService blockchainService,
            [FromServices] AppDbContext db)
        {
            if (request.File == null || request.File.Length == 0)
                return BadRequest("No file uploaded");

            using var stream = request.File.OpenReadStream();
            var hash = hashService.ComputeSHA256(stream);

            var doc = await db.DocumentHashes
                .Include(d => d.User)
                .FirstOrDefaultAsync(d => d.Hash == hash);

            object? blockchainData = null;
            if (blockchainService.IsConfigured())
            {
                var chainResult = await blockchainService.VerifyDocumentOnChain(hash);
                if (chainResult.HasValue)
                {
                    blockchainData = new
                    {
                        onChain = chainResult.Value.exists,
                        uploader = chainResult.Value.uploader,
                        timestamp = DateTimeOffset.FromUnixTimeSeconds(chainResult.Value.timestamp).DateTime
                    };
                }
            }

            return Ok(new
            {
                hash,
                isValid = doc != null,
                document = doc != null ? new
                {
                    fileName = doc.FileName,
                    uploadedBy = doc.User.Username,
                    uploadedAt = doc.CreatedAt,
                    isOnChain = doc.IsOnChain,
                    blockchainTxHash = doc.BlockchainTxHash
                } : null,
                blockchain = blockchainData
            });
        }

        [HttpGet("my-documents")]
        public async Task<IActionResult> GetMyDocuments([FromServices] AppDbContext db)
        {
            var userId = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);

            var docs = await db.DocumentHashes
                .Where(d => d.UserId == userId)
                .OrderByDescending(d => d.CreatedAt)
                .Select(d => new
                {
                    d.Id,
                    d.Hash,
                    d.FileName,
                    d.FileType,
                    d.FileSize,
                    d.CreatedAt,
                    d.IsOnChain,
                    d.BlockchainTxHash
                })
                .ToListAsync();

            return Ok(docs);
        }

        [HttpPost("{id}/register-blockchain")]
        public async Task<IActionResult> RegisterOnBlockchain(
            int id,
            [FromServices] BlockchainService blockchainService,
            [FromServices] AppDbContext db)
        {
            var userId = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);
            var doc = await db.DocumentHashes.FirstOrDefaultAsync(d => d.Id == id && d.UserId == userId);

            if (doc == null)
                return NotFound("Document not found");

            if (doc.IsOnChain)
                return BadRequest("Document already on blockchain");

            // Check if blockchain is configured
            if (!blockchainService.IsConfigured())
            {
                // Demo mode - simulate blockchain registration
                doc.IsOnChain = true;
                doc.BlockchainTxHash = "0xDEMO" + Guid.NewGuid().ToString("N");
                await db.SaveChangesAsync();

                return Ok(new
                {
                    message = "Document registered on blockchain (Demo Mode)",
                    transactionHash = doc.BlockchainTxHash,
                    demo = true
                });
            }

            var privateKey = Request.Headers["X-Private-Key"].ToString();
            if (string.IsNullOrEmpty(privateKey))
                return BadRequest("Private key required in X-Private-Key header");

            var txHash = await blockchainService.RegisterDocumentOnChain(doc.Hash, privateKey);
            
            if (txHash == null)
                return StatusCode(500, "Failed to register on blockchain");

            doc.IsOnChain = true;
            doc.BlockchainTxHash = txHash;
            await db.SaveChangesAsync();

            return Ok(new
            {
                message = "Document registered on blockchain",
                transactionHash = txHash
            });
        }
    }
}
