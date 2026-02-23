import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
// Adicionada a importação de withInterceptors e removida a duplicata
import { provideHttpClient, withInterceptors } from '@angular/common/http'; 

import { routes } from './app.routes';
// Certifique-se de que o caminho para o seu interceptor está correto
import { authInterceptor } from './services/auth.interceptor'; 

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }), 
    provideRouter(routes),
    // Configuração correta com o interceptor de autenticação
    provideHttpClient(withInterceptors([authInterceptor])) 
  ]
};