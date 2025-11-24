import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { roleGuard } from './core/guards/role.guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/login',
    pathMatch: 'full'
  },
  {
    path: 'login',
    loadComponent: () => import('./auth/login/login.component').then(m => m.LoginComponent)
  },
  {
    path: 'customer',
    canActivate: [authGuard, roleGuard],
    data: { role: 'CUSTOMER' },
    children: [
      {
        path: 'dashboard',
        loadComponent: () => import('./customer/dashboard/dashboard.component').then(m => m.DashboardComponent)
      },
      {
        path: 'transactions',
        loadComponent: () => import('./customer/transactions/transactions.component').then(m => m.TransactionsComponent)
      },
      {
        path: 'topup',
        loadComponent: () => import('./customer/topup/topup.component').then(m => m.TopupComponent)
      },
      {
        path: 'withdraw',
        loadComponent: () => import('./customer/withdraw/withdraw.component').then(m => m.WithdrawComponent)
      },
      {
        path: 'success',
        loadComponent: () => import('./customer/success/success.component').then(m => m.SuccessComponent)
      }
    ]
  },
  {
    path: 'admin',
    canActivate: [authGuard, roleGuard],
    data: { role: 'SUPER_ADMIN' },
    children: [
      {
        path: 'transactions',
        loadComponent: () => import('./admin/transactions/transactions.component').then(m => m.TransactionsComponent)
      }
    ]
  }
];

