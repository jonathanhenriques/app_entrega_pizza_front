import { Component, OnInit, OnDestroy } from '@angular/core'; // Adicionado OnDestroy
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Subscription, interval } from 'rxjs'; // Adicionado interval aqui
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent implements OnInit {
  pedidosDisponiveis: any[] = [];
  minhasEntregasAtuais: any[] = [];
  ganhosHoje: any = { totalEntregas: 0, valorEstimado: 0 };
  
 // No ngOnInit ou como valor inicial da variável
  idMotoboyLogado = localStorage.getItem('motoboyId') || '';

  constructor(private api: ApiService, private router: Router) {}

  // Dentro da classe
  private pollingSub?: Subscription;

  ngOnInit(): void {
  this.carregarDados();
  // Configura a verificação automática a cada 10 segundos
  this.pollingSub = interval(10000).subscribe(() => {
    this.verificarNovosPedidos();
  });
}

// Para economizar recursos, cancelamos o polling quando sair da tela
ngOnDestroy(): void {
  this.pollingSub?.unsubscribe();
}

verificarNovosPedidos(): void {
  this.api.getPedidosDisponiveis().subscribe(dados => {
    // Se a lista aumentou, podemos emitir um alerta sonoro ou visual
    if (dados.length > this.pedidosDisponiveis.length) {
      console.log("Novo pedido na cozinha! 🍕");
    }
    this.pedidosDisponiveis = dados;
  });
}

  
// Adicione esta variável na classe DashboardComponent
  isLoading = true;

  // Atualize o método carregarDados
  carregarDados(): void {
    this.isLoading = true; // Inicia a animação
    
    // Simulamos um pequeno delay para a animação ser visível ou apenas esperamos a API
    this.api.getPedidosDisponiveis().subscribe({
      next: (dados) => {
        this.pedidosDisponiveis = dados;
        // Quando os dados chegam, paramos a animação
        setTimeout(() => this.isLoading = false, 500); 
      },
      error: () => this.isLoading = false
    });
  
  // Repita a lógica para as outras chamadas (minhasEntregas e ganhosHoje) [cite: 136, 137]
  }

  aceitarPedido(id: string): void {
    this.api.pegarEntrega(id, this.idMotoboyLogado).subscribe(() => {
      alert('Pedido aceito! 🛵');
      this.carregarDados();
    });
  }

  finalizar(id: string): void {
    this.api.finalizarEntrega(id).subscribe(() => {
      alert('Entrega concluída! 🍕');
      this.carregarDados();
    });
  }

  logout(): void {
    localStorage.removeItem('token'); // Remove o token de segurança
    this.router.navigate(['/login']); // Volta para a tela de entrada
  }
}