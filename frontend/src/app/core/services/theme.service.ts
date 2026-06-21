import { Injectable } from '@angular/core';

const THEME_KEY = 'app_theme_dark';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private dark = false;

  constructor() {
    const saved = localStorage.getItem(THEME_KEY);
    this.dark = saved === '1';
    this.apply();
  }

  isDark(): boolean {
    return this.dark;
  }

  toggle(): boolean {
    this.dark = !this.dark;
    localStorage.setItem(THEME_KEY, this.dark ? '1' : '0');
    this.apply();
    return this.dark;
  }

  private apply() {
    const root = document.documentElement;
    if (this.dark) {
      root.classList.remove('theme-light');
      root.classList.add('theme-dark');
    } else {
      root.classList.remove('theme-dark');
      root.classList.add('theme-light');
    }
  }
}
