import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { MemberService } from '../../../core/services/member-service';
import { ActivatedRoute, NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';
import { AgePipe } from '../../../core/pipes/age-pipe';
import { AccountService } from '../../../core/services/account-service';

@Component({
  selector: 'app-member-detailed',
  imports: [RouterLink, RouterLinkActive, RouterLink, RouterOutlet, AgePipe],
  templateUrl: './member-detailed.html',
  styleUrl: './member-detailed.css',
})
export class MemberDetailed implements OnInit {
  protected memberService = inject(MemberService);
  protected route = inject(ActivatedRoute);
  private accountService = inject(AccountService);
  private router = inject(Router);
  protected routeTitle = signal<string | undefined>('Profile');

  protected title = computed(() => {
    if(this.memberService.isEditMode()) return 'Edit Profile';
    return this.routeTitle()
  });

  protected isCurrentUser = computed(() => {
    return this.accountService.currentUser()?.id === this.route.snapshot.paramMap.get('id');
  });
  

  ngOnInit(): void {
    this.routeTitle.set(this.route.firstChild?.snapshot?.title);

    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe({
      next: () =>   {
        this.routeTitle.set(this.route.firstChild?.snapshot?.title);
      }
    })
  }
}