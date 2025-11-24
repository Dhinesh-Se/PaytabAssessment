import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  username = '';
  password = '';
  errorMessage = '';
  loading = false;
  
  constructor(
    private authService: AuthService,
    private router: Router
  ) {}
  
  onSubmit(): void {
    if (!this.username || !this.password) {
      return;
    }
    
    this.loading = true;
    this.errorMessage = '';
    
    this.authService.login({ username: this.username, password: this.password })
      .subscribe({
        next: (response) => {
          this.loading = false;
          if (response.role === 'CUSTOMER') {
            this.router.navigate(['/customer/dashboard']);
          } else if (response.role === 'SUPER_ADMIN') {
            this.router.navigate(['/admin/transactions']);
          }
        },
        error: (error) => {
          this.loading = false;
          this.errorMessage = 'Invalid username or password';
          console.error('Login error:', error);
        }
      });
  }
}
