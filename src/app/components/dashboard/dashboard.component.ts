import { Component, OnInit, OnDestroy } from '@angular/core'; // Adicionado OnDestroy
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Subscription, interval } from 'rxjs'; // Adicionado interval aqui
import { ApiService } from '../../services/api.service';
import { OcrService } from '../../services/ocr.service';
import { ThemeService } from '../../services/theme.service';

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
  
  isProcessing = false;
  isLoading = true;

  mostrarValidacao = false;
  dadosParaValidar: any;

 // Adicione ou verifique se existe dentro da classe DashboardComponent
  get isAdmin(): boolean {
    const role = localStorage.getItem('role');
    return role === 'ADMIN';
  }

 
  idMotoboyLogado = localStorage.getItem('motoboyId') || '';

  // Importe o ThemeService no construtor
constructor(
  private api: ApiService, 
  private router: Router,
  private ocr: OcrService,
  private theme: ThemeService // Adicionado aqui
) {}

toggleTheme() { this.theme.toggleTheme(); }
get isDark() { return this.theme.isDark; }

 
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



  confirmarImportacao(dados: any) {
    this.dadosParaValidar = dados;
    this.mostrarValidacao = true;
  }

  
  salvarPedidoValidado(dadosFinais: any) {
  this.api.registrarNovoPedido(dadosFinais).subscribe({
    next: () => {
      alert('Pedido importado com sucesso! Já está na sua lista. 🍕');
      this.mostrarValidacao = false;
      this.carregarDados(); // Recarrega a lista do motoboy
    },
    error: () => alert('Erro ao salvar. Verifique sua conexão.')
  });
}


onFileSelected(event: any) {
  const arquivo = event.target.files[0];
  if (arquivo) {
    this.isProcessing = true;
    this.ocr.lerNotaFiscal(arquivo)
      .then(dados => {
        // Se extraiu informações válidas, confirma
        if (dados.valorTotal > 0 || dados.endereco !== 'Endereço não identificado') {
          alert('✅ Nota lida com sucesso!');
          this.confirmarImportacao(dados);
        } else {
          alert('⚠️ Não conseguimos ler os dados. Tente uma foto mais clara.');
        }
      })
      .catch(() => alert('❌ Erro técnico no processamento da imagem.'))
      .finally(() => this.isProcessing = false);
  }
}



}