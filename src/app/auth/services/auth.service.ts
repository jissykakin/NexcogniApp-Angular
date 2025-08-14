import { HttpClient } from '@angular/common/http';
import { computed, inject, Injectable, PLATFORM_ID, signal } from '@angular/core';
import { catchError, map, Observable, of } from 'rxjs';
import { SecureStorageService } from '@app/common/services/secure-storage.service';
import { rxResource } from '@angular/core/rxjs-interop';

import { environment } from 'src/environments/environment.development';

import { AuthResponse, User } from '../interfaces/auth-response.interfaces';
import { log } from 'util';
import { isPlatformBrowser } from '@angular/common';


const baseUrl = environment.baseUrl;
type AuthStatus = 'checking' | 'authenticated' | 'not-authenticated';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private http = inject(HttpClient);
  private platformId = inject(PLATFORM_ID);

  /** Estado interno */
   private isBrowser(): boolean {
    return isPlatformBrowser(this.platformId);
  }

  private _authStatus = signal<AuthStatus>('checking');
  private _user = signal<User | null>(null);
  private _token = signal<string | null>(localStorage.getItem('token'));




  /** Recurso reactivo que revisa el estado del usuario */
  checkStatusResource = rxResource({
    loader: () => this.checkStatus(),
  });

   // Estado derivado
  authStatus = computed<AuthStatus>(() => {
    if (this._authStatus() === 'checking') return 'checking';
    return this._user() ? 'authenticated' : 'not-authenticated';
  });
  user = computed(() => this._user());
  token = computed(() => this._token());

  constructor() {
    const savedToken = localStorage.getItem('token') ;
      if (savedToken) {
        this._token.set(savedToken);
      }
  }

  /** Login de usuario */
  login(email: string, password: string): Observable<boolean> {
    return this.http
      .post<AuthResponse>(`${baseUrl}/login`, {
        email : email,
        password : password,
      })
      .pipe(
        map((resp) => this.handleAuthSuccess(resp)),
        catchError((error: any) => this.handleAuthError(error))
      );
  }

   /** Verifica estado del usuario */
  checkStatus(): Observable<boolean> {
    const token =   localStorage.getItem('token')
    console.log("token desde ckech",token);

    if (!token) {
      this.logout();
      return of(false);
    }

    return this.http
      .get<AuthResponse>(`${baseUrl}/login/check-status`, {
      })
      .pipe(
        map((resp) => this.handleAuthSuccess(resp)),
        catchError((error: any) => this.handleAuthError(error))
      );
  }

  /** Cierra sesión */
  logout() {
    this._user.set(null);
    this._token.set(null);
    this._authStatus.set('not-authenticated');
    localStorage.removeItem('token');
  }

  /** Manejo de error de autenticación */
  private handleAuthError(error: any) {
    this.logout();
    return of(false);
  }

  /** Manejo exitoso de autenticación */
  private handleAuthSuccess({ JWTToken, user }: AuthResponse) {
    this._user.set(user);
    this._authStatus.set('authenticated');
    this._token.set(JWTToken);
    localStorage.setItem('token', JWTToken);
    return true;
  }


}
