import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface TransactionRequest {
  cardNumber: string;
  pin: string;
  amount: number;
  type: 'withdraw' | 'topup';
}

export interface TransactionResponse {
  success: boolean;
  message: string;
  balance: number | null;
  cardNumber: string;
  type: string;
  amount: number;
}

export interface TransactionLog {
  id: number;
  cardNumber: string;
  type: string;
  amount: number;
  status: string;
  timestamp: string;
  responseMessage: string;
}

export interface Card {
  cardNumber: string;
  balance: number;
  customerId: string;
}

@Injectable({
  providedIn: 'root'
})
export class BankingService {
  private apiUrl = environment.apiUrl;
  
  constructor(private http: HttpClient) {}
  
  processTransaction(request: TransactionRequest): Observable<TransactionResponse> {
    return this.http.post<TransactionResponse>(`${this.apiUrl}/transaction`, request);
  }
  
  getCustomerBalance(): Observable<number> {
    return this.http.get<number>(`${this.apiUrl}/customer/balance`);
  }
  
  getCustomerTransactions(): Observable<TransactionLog[]> {
    return this.http.get<TransactionLog[]>(`${this.apiUrl}/customer/transactions`);
  }
  
  getCustomerCards(): Observable<Card[]> {
    return this.http.get<Card[]>(`${this.apiUrl}/customer/cards`);
  }
  
  getAllTransactions(filters?: {
    cardNumber?: string;
    type?: string;
    startDate?: string;
    endDate?: string;
  }): Observable<TransactionLog[]> {
    let params: any = {};
    if (filters) {
      if (filters.cardNumber) params.cardNumber = filters.cardNumber;
      if (filters.type) params.type = filters.type;
      if (filters.startDate) params.startDate = filters.startDate;
      if (filters.endDate) params.endDate = filters.endDate;
    }
    return this.http.get<TransactionLog[]>(`${this.apiUrl}/admin/transactions`, { params });
  }
}

