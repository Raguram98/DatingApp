using System;
using API.DTOs;
using API.Entities;
using AutoMapper;

namespace API.Profiles;

public class MemberProfiles : Profile
{
    public MemberProfiles()
    {
        CreateMap<Member, MemberDto>();
        CreateMap<MemberDto, Member>();
        CreateMap<Photo, PhotoDto>();
        CreateMap<PhotoDto, Photo>();
    }
}
