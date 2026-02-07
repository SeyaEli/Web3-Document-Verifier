using Microsoft.AspNetCore.Http;

namespace Web3DocumentVerifier.DTOs
{
    public class UploadDocumentRequest
    {
        public IFormFile? File { get; set; }
    }
}
