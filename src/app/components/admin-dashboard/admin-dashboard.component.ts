import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router';
import { ApiService } from '../../services/api.service';
import { ThemeService } from '../../services/theme.service';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './admin-dashboard.component.html',
  styleUrl: './admin-dashboard.component.scss'
})
export class AdminDashboardComponent implements OnInit {
  faturamentoTotal: number = 0;
  pedidosAtrasados: any[] = [];
  rankingEficiencia: any[] = [];
  todosPedidos: any[] = [];
  motoboysLivres: any[] = []; // ADICIONADO: Corrige o erro TS2339

  constructor(
    private api: ApiService, 
    private router: Router,
    private theme: ThemeService
  ) {}

  ngOnInit(): void {
    this.carregarDados();
  }

  carregarDados(): void {
    // 1. Busca Indicadores Financeiros e Operacionais
    this.api.getFaturamentoHoje().subscribe(valor => this.faturamentoTotal = valor);
    this.api.getPedidosAtrasados().subscribe(dados => this.pedidosAtrasados = dados);
    this.api.getMotoboysLivres().subscribe(dados => this.motoboysLivres = dados);
    
    // 2. Busca Monitoramento de Pedidos (Torre de Controle)
    this.api.getTodosPedidos().subscribe(res => {
      this.todosPedidos = res.content || res;
    });

    // 3. Busca Ranking de Eficiência
    this.api.getEficienciaMotoboys().subscribe((dados: any[]) => {
      this.rankingEficiencia = dados.map((item: any) => ({
        nome: item[0],
        media: Math.round(item[1]),
        entregas: item[2]
      })).sort((a: any, b: any) => a.media - b.media);
    });
  }

  confirmarCancelamento(id: string): void {
    if (confirm('Deseja realmente cancelar este pedido? Esta ação não pode ser desfeita.')) {
      this.api.cancelarPedido(id).subscribe({
        next: () => {
          alert('Pedido cancelado com sucesso! 🗑️');
          this.carregarDados(); // Atualiza a Torre de Controle
        },
        error: () => alert('Erro ao cancelar o pedido. Verifique se ele ainda está ativo.')
      });
    }
  }

  criarPedido(nome: string, end: string, tel: string, sab: string, val: any, pag: string) {
    const novoPedido = {
      nomeCliente: nome,
      endereco: end,
      telefone: tel,
      sabores: sab,
      valorTotal: val,
      formaPagamento: pag
    };

    this.api.registrarNovoPedido(novoPedido).subscribe({
      next: () => {
        alert('Pedido enviado para a cozinha! 🍕');
        this.carregarDados();
      },
      error: (err) => alert('Erro ao criar pedido: ' + err.status)
    });
  }

  logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    this.router.navigate(['/login']);
  }

  toggleTheme(): void { this.theme.toggleTheme(); }
  get isDark(): boolean { return this.theme.isDark; }
}