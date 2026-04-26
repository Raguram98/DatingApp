import { ResolveFn, Router } from '@angular/router';
import { Member } from '../../types/member';
import { inject } from '@angular/core/primitives/di';
import { MemberService } from '../../core/services/member-service';
import { EMPTY } from 'rxjs';

export const memberResolver: ResolveFn<Member> = (route, state) => {
  const memberService = inject(MemberService);
  const router = inject(Router);
  const memeberId = route.paramMap.get('id');
  
  if(!memeberId){
    router.navigate(['/not-found']);
    return EMPTY;;
  }

  return memberService.getMember(memeberId)
};
  