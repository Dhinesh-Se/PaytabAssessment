import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BankingService, TransactionLog } from '../../core/services/banking.service';

@Component({
  selector: 'app-admin-transactions',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="container">
      <h2>Super Admin - All Transactions</h2>
      
      <div class="card">
        <h3>Filters</h3>
        <div class="filters">
          <div class="form-group">
            <label for="cardNumber">Card Number</label>
            <input
              type="text"
              id="cardNumber"
              name="cardNumber"
              [(ngModel)]="filters.cardNumber"
              placeholder="Filter by card number"
            />
          </div>
          
          <div class="form-group">
            <label for="type">Transaction Type</label>
            <select id="type" name="type" [(ngModel)]="filters.type">
              <option value="">All Types</option>
              <option value="withdraw">Withdraw</option>
              <option value="topup">Top Up</option>
            </select>
          </div>
          
          <div class="form-group">
            <label for="startDate">Start Date</label>
            <input
              type="datetime-local"
              id="startDate"
              name="startDate"
              [(ngModel)]="filters.startDate"
            />
          </div>
          
          <div class="form-group">
            <label for="endDate">End Date</label>
            <input
              type="datetime-local"
              id="endDate"
              name="endDate"
              [(ngModel)]="filters.endDate"
            />
          </div>
          
          <div class="form-group">
            <button type="button" class="btn btn-primary" (click)="applyFilters()">
              Apply Filters
            </button>
            <button type="button" class="btn btn-secondary" (click)="clearFilters()" style="margin-left: 10px;">
              Clear
            </button>
          </div>
        </div>
      </div>
      
      <div class="card">
        <div *ngIf="loading" class="loading">Loading transactions...</div>
        
        <div *ngIf="!loading && transactions.length === 0" class="no-data">
          No transactions found.
        </div>
        
        <table *ngIf="!loading && transactions.length > 0">
          <thead>
            <tr>
              <th>ID</th>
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
              <td>{{ transaction.id }}</td>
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
    .filters {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 16px;
      margin-bottom: 16px;
    }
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
  filters = {
    cardNumber: '',
    type: '',
    startDate: '',
    endDate: ''
  };
  
  constructor(private bankingService: BankingService) {}
  
  ngOnInit(): void {
    this.loadTransactions();
  }
  
  loadTransactions(): void {
    this.loading = true;
    
    const filterParams: any = {};
    if (this.filters.cardNumber) {
      filterParams.cardNumber = this.filters.cardNumber;
    }
    if (this.filters.type) {
      filterParams.type = this.filters.type;
    }
    if (this.filters.startDate) {
      filterParams.startDate = new Date(this.filters.startDate).toISOString();
    }
    if (this.filters.endDate) {
      filterParams.endDate = new Date(this.filters.endDate).toISOString();
    }
    
    this.bankingService.getAllTransactions(filterParams).subscribe({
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
  
  applyFilters(): void {
    this.loadTransactions();
  }
  
  clearFilters(): void {
    this.filters = {
      cardNumber: '',
      type: '',
      startDate: '',
      endDate: ''
    };
    this.loadTransactions();
  }
}

