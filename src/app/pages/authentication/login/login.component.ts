import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-side-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class AppSideLoginComponent {
  [x: string]: any;

  loginData = { email: '', password: '' };
  registerData={username:'', email:'',password:''};
  errorMessage: string = '';

  constructor(private http: HttpClient, private router: Router) {}

  onLogin() {
    if (!this.loginData.email || !this.loginData.password) {
      this.errorMessage = 'Please fill in all fields.';
      return;
    }

    // Replace with your backend API endpoint
    this.http.post<any>('https://localhost:7214/api/Auth/login', this.loginData)
      .subscribe({
        next: (res) => {
          if (res && res.token) {
            localStorage.setItem('authToken', res.token); // Save token
      
      
            this.router.navigate(['/dashboard']); // Redirect to dashboard
          } else {
            this.errorMessage = 'Invalid login response.';
          }
        },
        error: () => {
          this.errorMessage = 'Invalid email or password.';
        }
      });
  }
  onregisterUser(){
 if (!this.registerData.username || !this.registerData.email || !this.registerData.password) {
      this.errorMessage = 'Please fill in all fields.';
      return;
    }

    // Replace with your backend API endpoint
    this.http.post<any>('https://localhost:7214/api/Auth/register', this.loginData)
      .subscribe({
        next: (res) => {
         if (res && res.status === 'success' && res.token) {
            localStorage.setItem('authToken', res.token); // Save token
            this.router.navigate(['/dashboard']); // Redirect to dashboard
            this.errorMessage = res.message || 'User created successfully!';
          } else {
            this.errorMessage = 'User Could not be registered!';
          }
        },
        error: () => {
          this.errorMessage = 'Try Again!';
        }
      });
  }
}
