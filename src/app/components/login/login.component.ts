import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { ApiService } from '../../services/api.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {

  constructor(
    private api: ApiService, 
    private router: Router
  ) {}

  entrar(user: string, pass: string) {
    if (!user || !pass) {
      alert('Por favor, preencha todos os campos!');
      return;
    }

    const credentials = { login: user, password: pass };

    // No login.component.ts
  this.api.login(credentials).subscribe({
    next: (res: any) => {
      if (res && res.token) {
        localStorage.setItem('token', res.token);
        localStorage.setItem('motoboyId', res.id); 
        localStorage.setItem('role', res.role);
        
        // LÓGICA DE REDIRECIONAMENTO POR PERFIL
        if (res.role === 'ADMIN') {
          this.router.navigate(['/admin']); // Se for admin, vai para a gestão
        } else {
          this.router.navigate(['/dashboard']); // Se for user, vai para as entregas
        }
      }
    },
    error: (err) => alert('Usuário ou senha inválidos!')
});
  }
}