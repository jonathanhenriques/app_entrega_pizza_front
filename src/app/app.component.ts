import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  // AppComponent agora é apenas o hospedeiro das rotas


  ngOnInit() {
    this.verificarModoNoturno();
  }

  verificarModoNoturno() {
    const hora = new Date().getHours();
    // Ativa entre 18h e 6h da manhã
    if (hora >= 18 || hora <= 6) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  }

}