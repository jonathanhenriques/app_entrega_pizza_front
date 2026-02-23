import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';

export const roleGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const userRole = localStorage.getItem('role'); // Salvo no login [cite: 119]

  if (userRole === 'ADMIN') {
    return true;
  }

  alert('Acesso restrito a administradores!');
  router.navigate(['/dashboard']);
  return false;
};