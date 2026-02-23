import { Injectable } from '@angular/core';
import * as Tesseract from 'tesseract.js';

@Injectable({ providedIn: 'root' })
export class OcrService {

  async lerNotaFiscal(imagem: File): Promise<any> {
    // Inicializa o motor de busca em Português
    const { data: { text } } = await Tesseract.recognize(imagem, 'por', {
      logger: m => console.log(m) // Acompanha o progresso no console
    });

    return this.extrairDados(text);
  }

  private extrairDados(texto: string): any {
    // Exemplo de Regex simples para capturar endereços e valores (precisa de ajuste conforme a nota)
    const linhas = texto.split('\n');
    
    return {
      endereco: this.identificarEndereco(texto),
      valorTotal: this.identificarValor(texto),
      sabores: "Importado via Scan", // Placeholder
      formaPagamento: "A DEFINIR"   // Placeholder
    };
  }

  private identificarEndereco(texto: string): string {
    // Busca por padrões comuns: "Rua", "Av", "Bairro"
    const regex = /(Rua|Av|Avenida|Praça|Travessa)\s+.*?(?=\n|,|$)/gi;
    const match = texto.match(regex);
    return match ? match[0] : '';
  }

  private identificarValor(texto: string): number {
    // Busca por "Total" ou "R$" seguido de números
    const regex = /(?:TOTAL|R\$)\s*[:=]?\s*(\d+[.,]\d{2})/gi;
    const match = regex.exec(texto);
    return match ? parseFloat(match[1].replace(',', '.')) : 0;
  }

  // Adicione este método ao seu ocr.service.ts
private async preprocessarImagem(file: File): Promise<string> {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = (e: any) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d')!;
        canvas.width = img.width;
        canvas.height = img.height;
        
        // Aplica filtro de escala de cinza e alto contraste
        ctx.filter = 'grayscale(100%) contrast(150%)';
        ctx.drawImage(img, 0, 0);
        
        resolve(canvas.toDataURL('image/jpeg', 0.9));
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  });
}
}