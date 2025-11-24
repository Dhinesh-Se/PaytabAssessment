import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { BankingService } from '../../core/services/banking.service';

@Component({
  selector: 'app-topup',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './topup.component.html',
  styleUrls: ['./topup.component.scss']
})
export class TopupComponent {
  cardNumber = '4123456789123456';
  pin = '';
  amount: number | null = null;
  loading = false;
  errorMessage = '';
  successMessage = '';
  
  constructor(
    private bankingService: BankingService,
    private router: Router
  ) {}
  
  onSubmit(): void {
    if (!this.cardNumber || !this.pin || !this.amount || this.amount <= 0) {
      return;
    }
    
    this.loading = true;
    this.errorMessage = '';
    this.successMessage = '';
    
    const request = {
      cardNumber: this.cardNumber,
      pin: this.pin,
      amount: this.amount,
      type: 'topup' as const
    };
    
    this.bankingService.processTransaction(request).subscribe({
      next: (response) => {
        this.loading = false;
        if (response.success) {
          // Navigate to success page with transaction details
          this.router.navigate(['/customer/success'], {
            queryParams: {
              message: response.message,
              type: 'topup',
              amount: response.amount,
              balance: response.balance
            }
          });
        } else {
          this.errorMessage = response.message;
        }
      },
      error: (error) => {
        this.loading = false;
        this.errorMessage = error.error?.message || 'Error processing top-up';
        console.error('Top-up error:', error);
      }
    });
  }
  
  goBack(): void {
    this.router.navigate(['/customer/dashboard']);
  }
}
