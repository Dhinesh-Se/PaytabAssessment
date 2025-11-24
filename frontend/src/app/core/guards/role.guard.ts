import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';

export const roleGuard: CanActivateFn = (route) => {
  const router = inject(Router);
  const requiredRole = route.data?.['role'];
  const userRole = localStorage.getItem('role');
  
  if (requiredRole && userRole !== requiredRole) {
    router.navigate(['/login']);
    return false;
  }
  
  return true;
};

