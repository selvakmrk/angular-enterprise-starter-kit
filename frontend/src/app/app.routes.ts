import { Routes } from '@angular/router';
import { MainLayout } from './layout/main-layout/main-layout';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  {
    path: 'login',
    loadComponent: () => import('./features/auth/login/login').then(m => m.Login),
  },
  {
    path: '',
    component: MainLayout,
    canActivate: [authGuard],
    children: [
      {
        path: 'dashboard',
        loadComponent: () =>
          import('./features/dashboard/dashboard').then(m => m.Dashboard),
      },
      {
        path: 'users',
        loadComponent: () =>
          import('./features/users/user-list/user-list').then(m => m.UserList),
      },
      {
        path: 'users/add',
        loadComponent: () =>
          import('./features/users/user-form/user-form').then(m => m.UserForm),
      },
      {
        path: 'users/edit/:id',
        loadComponent: () =>
          import('./features/users/user-form/user-form').then(m => m.UserForm),
      },
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full',
      },
    ],
  },
];
