import { Component, Host, HostListener, inject, OnDestroy, OnInit, signal, ViewChild } from '@angular/core';
import { DatePipe } from '@angular/common';
import { MemberService } from '../../../core/services/member-service';
import { EditableMember } from '../../../types/EditableMember';
import { FormsModule, NgForm } from '@angular/forms';
import { ToastService } from '../../../core/services/toast-service';
import { Member } from '../../../types/member';
import { AccountService } from '../../../core/services/account-service';

@Component({
  selector: 'app-member-profile',
  imports: [DatePipe, FormsModule],
  templateUrl: './member-profile.html',
  styleUrl: './member-profile.css',
})
export class MemberProfile implements OnInit, OnDestroy {
  @ViewChild('editForm') editForm?: NgForm;
  @HostListener('window:beforeunload', ['$event']) notify($event: BeforeUnloadEvent){
    if(this.editForm?.dirty)
      $event.preventDefault();
  }
  protected accountService = inject(AccountService);
  protected memberService = inject(MemberService);
  private toast = inject(ToastService);
  protected editableMember: EditableMember = {
    displayName: '',
    description: '',
    city: '',
    country: '',
  };

  ngOnInit(): void {

    this.editableMember = {
      displayName: this.memberService.member()?.displayName || '',
      description: this.memberService.member()?.description || '',
      city: this.memberService.member()?.city || '',
      country: this.memberService.member()?.country || ''
    };
  }

  updateProfile() {
    if (!this.memberService.member()) return;
    const updateMember = { ...this.memberService.member(), ...this.editableMember }
    this.memberService.updateMember(this.editableMember).subscribe({
      next: () => {
        const currentUser = this.accountService.currentUser();
        if(currentUser && updateMember.displayName !== currentUser?.displayName) {
          currentUser.displayName = updateMember.displayName;
        }
        this.toast.success('Profile Updated Successfully');
        this.memberService.isEditMode.set(false);
        this.memberService.member.set(updateMember as Member);
        this.editForm?.reset(this.editableMember);
      }
    })
  }
  ngOnDestroy(): void {
    if (this.memberService.isEditMode())
      this.memberService.isEditMode.set(false);
  }
}
