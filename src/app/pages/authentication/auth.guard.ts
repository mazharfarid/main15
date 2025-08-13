import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {

  constructor(private router: Router) {}

  canActivate(): boolean {
    const token = localStorage.getItem('authToken');

    // 🚫 No token → redirect to login
    if (!token) {
      this.router.navigate(['/authentication/login']);
      return false;
    }

    // 🚫 Expired or invalid token → redirect to login
    if (this.isTokenExpired(token)) {
      localStorage.removeItem('authToken'); // Clear invalid token
      this.router.navigate(['/authentication/login']);
      return false;
    }

    // ✅ Valid token → allow navigation
    return true;
  }

  private isTokenExpired(token: string): boolean {
    try {
      const decoded: any = this.decodeToken(token);

      // If token has no expiry → treat as expired
      if (!decoded.exp) {
        return true;
      }

      const expiry = decoded.exp * 1000; // Convert seconds to ms
      return Date.now() > expiry;
    } catch {
      return true; // Token invalid
    }
  }

  private decodeToken(token: string): any {
    const payload = token.split('.')[1];
    const decodedPayload = atob(
      payload.replace(/-/g, '+').replace(/_/g, '/') // handle URL-safe base64
    );
    return JSON.parse(decodedPayload);
  }
}
