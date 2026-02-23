import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router'; // Import necessário para o botão voltar
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-historico',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './historico.component.html',
  styleUrl: './historico.component.scss'
})
export class HistoricoComponent implements OnInit {
  historicoEntregas: any[] = [];
  idMotoboyLogado: string | null = '';

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    // Recuperamos o ID do motoboy que foi salvo no momento do login
    this.idMotoboyLogado = localStorage.getItem('motoboyId');

    if (this.idMotoboyLogado) {
      this.carregarHistorico();
    }
  }

  carregarHistorico(): void {
    // Usamos o endpoint de histórico que busca pedidos com status ENTREGUE [cite: 150, 248]
    this.api.getHistoricoMotoboy(this.idMotoboyLogado!).subscribe({
      next: (dados) => this.historicoEntregas = dados,
      error: (err) => console.error('Erro ao carregar histórico:', err)
    });
  }
}