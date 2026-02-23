import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ApiService } from '../../services/api.service';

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
  motoboysLivres: any[] = [];
  
  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.carregarIndicadores();
  }

  

  carregarIndicadores(): void {
    this.api.getFaturamentoHoje().subscribe(valor => this.faturamentoTotal = valor);
    this.api.getPedidosAtrasados().subscribe(dados => this.pedidosAtrasados = dados);
    this.api.getMotoboysLivres().subscribe(dados => this.motoboysLivres = dados);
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
        alert('Pedido emitido com sucesso! 🍕');
        this.carregarIndicadores(); // Atualiza os números após criar
      },
      error: (err) => alert('Erro ao criar pedido: ' + err.status)
    });
  }
}