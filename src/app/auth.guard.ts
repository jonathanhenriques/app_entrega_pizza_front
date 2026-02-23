import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';

export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const token = localStorage.getItem('token');

  // Se o token existe, permite o acesso à rota
  if (token) {
    return true;
  }

  // Se não existir, redireciona para o login e bloqueia a entrada
  alert('Acesso negado! Por favor, faça login primeiro.');
  router.navigate(['/login']);
  return false;
};