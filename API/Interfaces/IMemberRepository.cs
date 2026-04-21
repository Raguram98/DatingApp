using System;
using API.Entities;

namespace API.Interfaces;

public interface IMemberRepository
{
    Task<IReadOnlyList<Member>> GetMembersAsync();
    Task<Member?> GetMemberByIdAsync(string id);
    Task<IReadOnlyList<Photo>> GetPhotosForMemberAsync(string memberId);
    void UpdateMemberAsync(Member member);
    Task<bool> SaveAllAsync();
} 
