import { Routes, CanMatchFn } from '@angular/router';
import { notAuthenticatedGuard } from './auth/guards/not-authenticated.guard';
import { AuthGuard } from './auth/guards/auth.guard';


export const routes: Routes = [

  {
    path: 'auth',
    loadChildren: () => import('./auth/auth.routes'),
    canMatch: [notAuthenticatedGuard],
  },

  {
    path: 'dashboard',
    loadChildren: () => import('./dashboard/dashboard.routes'),
    canMatch: [
      AuthGuard
    ],
  },
  {
    path: '**',
    redirectTo: 'auth',
  },

];
