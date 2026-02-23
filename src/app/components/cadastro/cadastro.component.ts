import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { ApiService } from '../../services/api.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-cadastro',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './cadastro.component.html',
  styleUrl: './cadastro.component.scss' // Pode reutilizar o SCSS do login
})
export class CadastroComponent {

  constructor(private api: ApiService, private router: Router) {}

  cadastrar(user: string, pass: string) {
    // Agora fixamos o papel como USER por segurança [cite: 170]
    const novoUsuario = { login: user, password: pass, role: 'USER' };
    
    this.api.registrarUsuario(novoUsuario).subscribe({
      next: () => {
        alert('Cadastro realizado!');
        this.router.navigate(['/login']);
      }
    });
  }
}