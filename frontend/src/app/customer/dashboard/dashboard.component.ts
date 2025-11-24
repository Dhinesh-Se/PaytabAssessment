import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { BankingService } from '../../core/services/banking.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  balance = 0;
  loadingBalance = true;
  recentTransactions: any[] = [];
  
  constructor(private bankingService: BankingService) {}
  
  ngOnInit(): void {
    this.loadBalance();
    this.loadRecentTransactions();
  }
  
  loadBalance(): void {
    this.bankingService.getCustomerBalance().subscribe({
      next: (balance) => {
        this.balance = balance;
        this.loadingBalance = false;
      },
      error: (error) => {
        console.error('Error loading balance:', error);
        this.loadingBalance = false;
      }
    });
  }
  
  loadRecentTransactions(): void {
    this.bankingService.getCustomerTransactions().subscribe({
      next: (transactions) => {
        this.recentTransactions = transactions.slice(0, 5);
      },
      error: (error) => {
        console.error('Error loading transactions:', error);
      }
    });
  }
}
