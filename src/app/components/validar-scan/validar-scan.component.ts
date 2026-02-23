import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service'; // Importe o serviço

@Component({
  selector: 'app-validar-scan',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './validar-scan.component.html',
  styleUrl: './validar-scan.component.scss'
})
export class ValidarScanComponent implements OnInit {
  @Input() dadosLidos: any; 
  @Output() aoConfirmar = new EventEmitter<any>();
  @Output() aoCancelar = new EventEmitter<void>();

  // Corrigido: Tipagem do serviço para injeção correta
  constructor(private api: ApiService) {}

  ngOnInit() {
    this.recalcular(); // Inicia o cálculo ao abrir
  }

  // Corrigido: Adicionado o método que o HTML está chamando
  recalcular() {
    navigator.geolocation.getCurrentPosition((pos) => {
      const coords = `${pos.coords.longitude},${pos.coords.latitude}`;
      this.calcularDistancia(coords);
    });
  }

  calcularDistancia(origem: string) {
    // Corrigido: Tipagem do parâmetro 'res'
    this.api.getEstimativaLogistica(origem, this.dadosLidos.endereco).subscribe({
      next: (res: any) => {
        this.dadosLidos.distanciaKm = (res.routes[0].distance / 1000).toFixed(1);
        this.dadosLidos.tempoMin = Math.round(res.routes[0].duration / 60);
      },
      error: (err: any) => console.error('Erro no cálculo logístico:', err)
    });
  }

  confirmar() { this.aoConfirmar.emit(this.dadosLidos); }
  cancelar() { this.aoCancelar.emit(); }
}