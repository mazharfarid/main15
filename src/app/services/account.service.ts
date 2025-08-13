// account.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment.development';

@Injectable({
  providedIn: 'root'
})
export class AccountService {
  private serverName = environment.apiUrl;

  constructor(private http: HttpClient) {}

  Login(details: any): Observable<any> {
    return this.http.post(`${this.serverName}/api/Auth/login`, details);
  }

  registerUser(details: any): Observable<any> {
    return this.http.post(`${this.serverName}/api/Auth/register`, details);
  }

  // Save token in localStorage
  saveToken(token: string) {
    localStorage.setItem('token', token);
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  logout() {
    localStorage.removeItem('token');
  }
}
