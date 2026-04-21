using System;
using System.Security.Cryptography;
using System.Text;
using System.Text.Json;
using API.DTOs;
using API.Entities;
using Microsoft.EntityFrameworkCore;

namespace API.Data;

public class Seed
{
    public static async Task SeedUsers(AppDbContext context)
    {
        if (await context.Users.AnyAsync()) return;

        var membersData = File.ReadAllText("Data/UserSeedData.json");
        var members = JsonSerializer.Deserialize<List<SeedUserDto>>(membersData);

        if(members == null)
        {
            Console.WriteLine("No members in seed data");
            return;
        }


        foreach (var member in members)
        {
            using var hmac = new HMACSHA512();
            
            var user = new AppUser
            {
                Id = member.Id,
                DisplayName = member.DisplayName,
                Email = member.Email,
                ImageUrl = member.ImageUrl,
                PasswordHash = hmac.ComputeHash(Encoding.UTF8.GetBytes("Pa$$w0rd")),
                PasswordSalt = hmac.Key,
                Member = new Member
                {
                    DisplayName = member.DisplayName,
                    DateOfBirth = member.DateOfBirth,
                    Description = member.Description,
                    City = member.City,
                    Country = member.Country,
                    ImageUrl = member.ImageUrl,
                    Gender = member.Gender,
                    Created = member.Created,
                    LastActive = member.LastActive,
                }
            };

            user.Member.Photos.Add(new Photo
            {
                Url = member.ImageUrl!,
                MemberId = user.Id
            });

            context.Users.Add(user);
        }
        
        await context.SaveChangesAsync();
    }
}
