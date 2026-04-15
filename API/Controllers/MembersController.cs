using API.Data;
using API.Entities;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class MembersController(AppDbContext context) : ControllerBase
    {
        [HttpGet]
        public async Task<ActionResult<IReadOnlyList<AppUser>>> GetMembers()
        {
            var members = await context.Users.ToListAsync();
            return members;
        } 

        [Authorize]
        [HttpGet("{id}")]
        public async Task<ActionResult<AppUser>> GetMenber(string id)
        {
            var member = await context.Users.FindAsync(id);

            if(member is not null) return member;

            return NotFound();
        }
    }
}
