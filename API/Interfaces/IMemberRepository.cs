using System;
using API.Entities;

namespace API.Interfaces;

public interface IMemberRepository
{
    Task<IReadOnlyList<Member>> GetMembersExceptAsync(string excludeMemberId);
    Task<Member?> GetMemberByIdAsync(string id);
    Task<IReadOnlyList<Photo>> GetPhotosForMemberAsync(string memberId);
    void UpdateMemberAsync(Member member);
    Task<bool> SaveAllAsync();
} 
