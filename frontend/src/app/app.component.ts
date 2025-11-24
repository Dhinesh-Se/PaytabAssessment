import { Component } from '@angular/core';
import { RouterOutlet, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterModule, CommonModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'Banking System';
  
  isAuthenticated(): boolean {
    return !!localStorage.getItem('token');
  }
  
  isCustomer(): boolean {
    const role = localStorage.getItem('role');
    return role === 'CUSTOMER';
  }
  
  isAdmin(): boolean {
    const role = localStorage.getItem('role');
    return role === 'SUPER_ADMIN';
  }
  
  logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    localStorage.removeItem('role');
    window.location.href = '/login';
  }
}
