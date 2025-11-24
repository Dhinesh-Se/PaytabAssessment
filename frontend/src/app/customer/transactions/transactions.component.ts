import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BankingService, TransactionLog } from '../../core/services/banking.service';

@Component({
  selector: 'app-customer-transactions',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="container">
      <h2>Transaction History</h2>
      
      <div class="card">
        <div *ngIf="loading" class="loading">Loading transactions...</div>
        
        <div *ngIf="!loading && transactions.length === 0" class="no-data">
          No transactions found.
        </div>
        
        <table *ngIf="!loading && transactions.length > 0">
          <thead>
            <tr>
              <th>Date & Time</th>
              <th>Card Number</th>
              <th>Type</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Message</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let transaction of transactions">
              <td>{{ transaction.timestamp | date:'short' }}</td>
              <td>{{ transaction.cardNumber }}</td>
              <td>{{ transaction.type | uppercase }}</td>
              <td>\${{ transaction.amount | number:'1.2-2' }}</td>
              <td>
                <span [class]="transaction.status.toLowerCase()">
                  {{ transaction.status }}
                </span>
              </td>
              <td>{{ transaction.responseMessage }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `,
  styles: [`
    .no-data {
      text-align: center;
      padding: 40px;
      color: #666;
    }
    .success {
      color: #388e3c;
      font-weight: 600;
    }
    .failed {
      color: #d32f2f;
      font-weight: 600;
    }
    .loading {
      text-align: center;
      padding: 40px;
      color: #666;
    }
  `]
})
export class TransactionsComponent implements OnInit {
  transactions: TransactionLog[] = [];
  loading = true;
  
  constructor(private bankingService: BankingService) {}
  
  ngOnInit(): void {
    this.loadTransactions();
  }
  
  loadTransactions(): void {
    this.bankingService.getCustomerTransactions().subscribe({
      next: (transactions) => {
        this.transactions = transactions;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading transactions:', error);
        this.loading = false;
      }
    });
  }
}

