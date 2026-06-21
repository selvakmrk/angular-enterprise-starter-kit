import { Component, inject } from '@angular/core';
import { Router, NavigationEnd, RouterModule } from '@angular/router';
import { filter } from 'rxjs/operators';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

interface Breadcrumb {
  label: string;
  url: string;
}

@Component({
  selector: 'app-breadcrumbs',
  imports: [RouterModule],
  templateUrl: './breadcrumbs.html',
  styleUrl: './breadcrumbs.scss',
})
export class Breadcrumbs {
  protected crumbs: Breadcrumb[] = [];

  private readonly router = inject(Router);

  constructor() {
    this.router.events
      .pipe(
        filter(evt => evt instanceof NavigationEnd),
        takeUntilDestroyed(),
      )
      .subscribe(() => {
        this.crumbs = this.buildCrumbs(this.router.url);
      });

    // build on init
    this.crumbs = this.buildCrumbs(this.router.url);
  }

  private buildCrumbs(url: string): Breadcrumb[] {
    const segments = url.split('/').filter(Boolean);
    let path = '';
    const home: Breadcrumb = { label: 'Home', url: '/' };
    const rest = segments.map(seg => {
      path += `/${seg}`;
      const label = seg.charAt(0).toUpperCase() + seg.slice(1).replace(/-/g, ' ');
      return { label, url: path };
    });
    return [home, ...rest];
  }
}
