import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { BankingService } from '../../core/services/banking.service';

@Component({
  selector: 'app-withdraw',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './withdraw.component.html',
  styleUrls: ['./withdraw.component.scss']
})
export class WithdrawComponent implements OnInit {
  cardNumber = '4123456789123456';
  pin = '';
  amount: number | null = null;
  currentBalance = 0;
  loading = false;
  errorMessage = '';
  successMessage = '';
  
  constructor(
    private bankingService: BankingService,
    private router: Router
  ) {}
  
  ngOnInit(): void {
    this.loadBalance();
  }
  
  loadBalance(): void {
    this.bankingService.getCustomerBalance().subscribe({
      next: (balance) => {
        this.currentBalance = balance;
      },
      error: (error) => {
        console.error('Error loading balance:', error);
      }
    });
  }
  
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
      type: 'withdraw' as const
    };
    
    this.bankingService.processTransaction(request).subscribe({
      next: (response) => {
        this.loading = false;
        if (response.success) {
          // Navigate to success page with transaction details
          this.router.navigate(['/customer/success'], {
            queryParams: {
              message: response.message,
              type: 'withdraw',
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
        this.errorMessage = error.error?.message || 'Error processing withdrawal';
        console.error('Withdrawal error:', error);
      }
    });
  }
  
  goBack(): void {
    this.router.navigate(['/customer/dashboard']);
  }
}
