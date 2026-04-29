import { inject, Injectable, signal } from '@angular/core';
import { environment } from '../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Member } from '../../types/member';
import { Photo } from '../../types/photo';
import { EditableMember } from '../../types/EditableMember';
import { tap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class MemberService {
  private http = inject(HttpClient);
  private baseUrl = environment.apiUrl;
  isEditMode = signal(false);
  member = signal<Member | null>(null);

   getMembers(){
      return this.http.get<Member[]>(this.baseUrl + 'members');
   }

   getMember(id: string){
      return this.http.get<Member>(this.baseUrl + 'members/' + id).pipe(
         tap(member => {
            this.member.set(member)
         })
      )
   }

   getMemberPhotos(id: string){
      return this.http.get<Photo[]>(this.baseUrl + 'members/' + id + '/photos');
   }
   updateMember(member: EditableMember){
      return this.http.put(this.baseUrl + 'members', member);   
   }
}
