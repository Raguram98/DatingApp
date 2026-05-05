using System;
using API.Entities;

namespace API.Interfaces;

public interface IMemberRepository
{
    Task<IReadOnlyList<Member>> GetMembersExceptAsync(string excludeMemberId);
    Task<Member?> GetMemberByIdAsync(string id);
    Task<Member?> GetMemberForUpdateAsync(string id);
    Task<IReadOnlyList<Photo>> GetPhotosForMemberAsync(string memberId);
    void UpdateMember(Member member);
    Task<bool> SaveAllAsync();
} 
