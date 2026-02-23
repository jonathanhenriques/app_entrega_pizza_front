import { Injectable } from '@angular/core';
import { createWorker, Worker } from 'tesseract.js';

@Injectable({ providedIn: 'root' })
export class OcrService {
  private worker?: Worker;
  private isReady = false;

  constructor() {
    this.inicializarMotor();
  }

  private async inicializarMotor() {
    this.worker = await createWorker('por', 1, {
      logger: m => console.log('Status OCR:', m.status),
    });
    this.isReady = true;
    console.log('🚀 Motor de OCR pronto para alta performance!');
  }

  async lerNotaFiscal(imagem: File): Promise<any> {
    if (!this.isReady || !this.worker) {
      throw new Error('O motor ainda está aquecendo. Aguarde um segundo.');
    }

    const { data: { text } } = await this.worker.recognize(imagem);
    return this.extrairDados(text);
  }

  private extrairDados(texto: string): any {
    return {
      // Agora os métodos existem e o erro sumirá
      endereco: this.identificarEndereco(texto),
      valorTotal: this.identificarValor(texto),
      sabores: "Scan Rápido",
      formaPagamento: "A DEFINIR"
    };
  }

  // MÉTODO ADICIONADO PARA CORRIGIR O ERRO
  private identificarEndereco(texto: string): string {
    const regex = /(Rua|Av|Avenida|Praça|Travessa)\s+.*?(?=\n|,|$)/gi;
    const match = texto.match(regex);
    return match ? match[0] : 'Endereço não identificado';
  }

  // MÉTODO ADICIONADO PARA CORRIGIR O ERRO
  private identificarValor(texto: string): number {
    const regex = /(?:TOTAL|R\$)\s*[:=]?\s*(\d+[.,]\d{2})/gi;
    const match = regex.exec(texto);
    return match ? parseFloat(match[1].replace(',', '.')) : 0;
  }

  async terminarMotor() {
    if (this.worker) {
      await this.worker.terminate();
      this.isReady = false;
    }
  }
}