import { Component, HostListener, OnDestroy, OnInit, inject } from '@angular/core';
import { RouterModule, Router, NavigationEnd } from '@angular/router';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { Subscription } from 'rxjs';
import { filter } from 'rxjs/operators';
import { AuthService } from '../../core/services/auth.service';
import { LayoutService } from '../../core/services/layout.service';

@Component({
  selector: 'app-sidebar',
  imports: [RouterModule, MatListModule, MatIconModule],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.scss',
})
export class Sidebar implements OnInit, OnDestroy {
  protected isOpen = true;
  protected isMobile = false;

  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly layout = inject(LayoutService);

  private sidebarSub: Subscription | null = null;
  private routerSub: Subscription | null = null;

  constructor() {
    this.sidebarSub = this.layout.sidebarOpen$.subscribe(open => {
      this.isOpen = open;
    });
  }

  ngOnInit(): void {
    this.isMobile = window.innerWidth < 900;
    this.isMobile ? this.layout.closeSidebar() : this.layout.openSidebar();

    this.routerSub = this.router.events
      .pipe(filter(evt => evt instanceof NavigationEnd))
      .subscribe(() => {
        if (window.innerWidth < 900) {
          this.layout.closeSidebar();
        }
      });
  }

  ngOnDestroy(): void {
    this.sidebarSub?.unsubscribe();
    this.routerSub?.unsubscribe();
  }

  @HostListener('window:resize')
  onResize(): void {
    this.isMobile = window.innerWidth < 900;
    this.isMobile ? this.layout.closeSidebar() : this.layout.openSidebar();
  }

  protected closeSidebar(): void {
    this.layout.closeSidebar();
  }

  protected isAuth(): boolean {
    return this.auth.isAuthenticated();
  }

  protected logout(): void {
    this.auth.logout();
    this.router.navigate(['/login']);
    this.layout.closeSidebar();
  }
}
