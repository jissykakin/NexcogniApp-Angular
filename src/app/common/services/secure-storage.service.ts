import { isPlatformBrowser } from '@angular/common';
import { inject, Injectable, PLATFORM_ID } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class SecureStorageService {

  private platformId = inject(PLATFORM_ID);

  /** Valida si estamos en el navegador */
  private isBrowser(): boolean {
    return isPlatformBrowser(this.platformId);
  }

  /** Obtiene un valor seguro del localStorage */
  getItem(key: string): string | null {
    return this.isBrowser() ? localStorage.getItem(key) : null;
  }

  /** Guarda un valor seguro en localStorage */
  setItem(key: string, value: string): void {
    if (this.isBrowser()) localStorage.setItem(key, value);
  }

  /** Elimina un valor del localStorage */
  removeItem(key: string): void {
    if (this.isBrowser()) localStorage.removeItem(key);
  }

  /** Limpia todo el localStorage */
  clear(): void {
    if (this.isBrowser()) localStorage.clear();
  }

}
