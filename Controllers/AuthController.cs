using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Web3DocumentVerifier.Data;
using Web3DocumentVerifier.DTOs;
using Web3DocumentVerifier.Models;
using Web3DocumentVerifier.Services;

namespace Web3DocumentVerifier.Controllers
{
    [ApiController]
    [Route("api/auth")]
    public class AuthController : ControllerBase
    {
        private readonly AppDbContext _db;
        private readonly AuthService _authService;

        public AuthController(AppDbContext db, AuthService authService)
        {
            _db = db;
            _authService = authService;
        }

        [HttpPost("register")]
        public async Task<IActionResult> Register(RegisterRequest request)
        {
            if (await _db.Users.AnyAsync(u => u.Username == request.Username))
                return BadRequest("Username already exists");

            var user = new User
            {
                Username = request.Username,
                PasswordHash = _authService.HashPassword(request.Password)
            };

            _db.Users.Add(user);
            await _db.SaveChangesAsync();

            var token = _authService.GenerateToken(user.Id, user.Username);

            return Ok(new { token, username = user.Username });
        }

        [HttpPost("login")]
        public async Task<IActionResult> Login(LoginRequest request)
        {
            var user = await _db.Users.FirstOrDefaultAsync(u => u.Username == request.Username);

            if (user == null || !_authService.VerifyPassword(request.Password, user.PasswordHash))
                return Unauthorized("Invalid credentials");

            var token = _authService.GenerateToken(user.Id, user.Username);

            return Ok(new { token, username = user.Username });
        }
    }
}
