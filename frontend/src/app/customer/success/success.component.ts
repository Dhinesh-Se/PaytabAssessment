import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-success',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './success.component.html',
  styleUrls: ['./success.component.scss']
})
export class SuccessComponent implements OnInit, OnDestroy {
  message = '';
  transactionData: any = null;
  countdown = 5;
  private countdownInterval: any;

  constructor(
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    // Get data from query params
    this.route.queryParams.subscribe(params => {
      this.message = params['message'] || 'Transaction completed successfully!';
      if (params['type']) {
        this.transactionData = {
          type: params['type'],
          amount: parseFloat(params['amount'] || '0'),
          balance: params['balance'] ? parseFloat(params['balance']) : null
        };
      }
    });

    // Start countdown
    this.countdownInterval = setInterval(() => {
      this.countdown--;
      if (this.countdown <= 0) {
        clearInterval(this.countdownInterval);
        this.goToDashboard();
      }
    }, 1000);
  }

  ngOnDestroy(): void {
    if (this.countdownInterval) {
      clearInterval(this.countdownInterval);
    }
  }

  goToDashboard(): void {
    this.router.navigate(['/customer/dashboard']);
  }

  viewTransactions(): void {
    this.router.navigate(['/customer/transactions']);
  }
}
