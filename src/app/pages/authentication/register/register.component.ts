import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-side-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss']
})
export class AppSideRegisterComponent {

  registerData = { username: '', email: '', password: '' };
  errorMessage: string = '';
  successMessage: string = '';

  constructor(private http: HttpClient, private router: Router) {}

  onregisterUser() {
    if (!this.registerData.username || !this.registerData.email || !this.registerData.password) {
      this.errorMessage = 'Please fill in all fields.';
      this.successMessage = '';
      return;
    }

    this.http.post<any>('https://localhost:7214/api/Auth/register', this.registerData)
      .subscribe({
        next: (res) => {
          if (res && res.status === 'success' && res.token) {
            localStorage.setItem('authToken', res.token);
            this.successMessage = res.message || 'User created successfully!';
            this.router.navigate(['/dashboard']);
          } else {
            this.errorMessage = res?.message || 'User could not be registered.';
            this.successMessage = '';
          }
        },
        error: (err) => {
          this.errorMessage = err.error?.message || 'Registration failed. Please try again.';
          this.successMessage = '';
        }
      });
  }
}