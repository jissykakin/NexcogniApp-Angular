import { CanMatchFn, Route, Router, UrlSegment, } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { inject } from '@angular/core';
import { firstValueFrom } from 'rxjs';

export const AuthGuard: CanMatchFn = async (
  route: Route,
  segments: UrlSegment[]
) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  const isAuthenticated = await firstValueFrom(authService.checkStatus());


  if (!isAuthenticated) {
    // No autenticado → redirigir al login
    console.log("esta autenticado", isAuthenticated);
    router.navigateByUrl('/auth/login');
    return false;
  }

  return true; // Autenticado → permitir acceso

};


