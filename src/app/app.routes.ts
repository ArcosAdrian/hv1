import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'dashboard',
    loadComponent: () => import('./pages/dashboard/dashboard'),
  },
  {
    path: 'videos',
    loadComponent: () => import('./pages/videos/videos'),
  },
  {
    path: 'analytics',
    loadComponent: () => import('./pages/analytics/analytics'),
  },
  {
    path: 'settings',
    loadComponent: () => import('./pages/settings/settings'),
  },
];
