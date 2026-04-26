import { AsyncPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Member } from '../../../types/member';
import { Observable } from 'rxjs/internal/Observable';
import { MemberService } from '../../../core/services/member-service';
import { MemberCard } from "../member-card/member-card";

@Component({
  selector: 'app-member-list',
  imports: [AsyncPipe, MemberCard],
  templateUrl: './member-list.html',
  styleUrl: './member-list.css',
})
export class MemberList {
  private memberService = inject(MemberService);
  protected readonly members$ = this.memberService.getMembers();
}
