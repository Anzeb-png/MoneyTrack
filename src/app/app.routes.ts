
import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },

  {
    path: 'dashboard',
    loadComponent: () =>
      import('./pages/dashboard/dashboard').then(m => m.Dashboard)
  },

  {
    path: 'statistics',
    loadComponent: () =>
      import('./pages/statistics/statistics').then(m => m.Statistics)
  },

  {
    path: 'transactions',
    loadComponent: () =>
      import('./pages/transactions/transactions').then(m => m.Transactions)
  },

  {
    path: 'login',
    loadComponent: () =>
      import('./pages/login/login').then(m => m.Login)
  },

  {
    path: 'register',
    loadComponent: () =>
      import('./pages/register/register').then(m => m.Register)
  },

  { path: '**', redirectTo: 'dashboard' }
];
