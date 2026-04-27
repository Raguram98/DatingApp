using System.Security.Claims;
using API.DTOs;
using API.Entities;
using API.Interfaces;
using AutoMapper;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
            
namespace API.Controllers
{
    [Authorize]
    [Route("api/[controller]")]
    [ApiController]
    public class MembersController(IMemberRepository memberRepository, IMapper mapper) : ControllerBase
    {
        [HttpGet]
        public async Task<ActionResult<IReadOnlyList<Member>>> GetMembers()
        {
            var currentUserId = User.FindFirstValue(ClaimTypes.NameIdentifier);
            var members = await memberRepository.GetMembersExceptAsync(currentUserId!);
            return Ok(mapper.Map<IReadOnlyList<MemberDto>>(members));
        } 
 
        [HttpGet("{id}")]
        public async Task<ActionResult<Member>> GetMember(string id)
        {
            var member = await memberRepository.GetMemberByIdAsync(id);
 
            if(member is not null) return Ok(mapper.Map<MemberDto>(member));

            return NotFound();
        }

        [HttpGet("{id}/photos")]
        public async Task<ActionResult<IReadOnlyList<Photo>>> GetPhotosForMember(string id)
        {
            var photos = await memberRepository.GetPhotosForMemberAsync(id);

            if(photos is not null) return Ok(mapper.Map<IReadOnlyList<PhotoDto>>(photos));

            return NotFound();
        }
    }
}
