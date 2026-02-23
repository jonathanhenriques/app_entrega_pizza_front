import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private darkMode = false;

  constructor() {
    // Tenta carregar a preferência salva
    const saved = localStorage.getItem('theme');
    this.darkMode = saved ? saved === 'dark' : this.isNightTime();
    this.aplicarTema();
  }

  toggleTheme() {
    this.darkMode = !this.darkMode;
    localStorage.setItem('theme', this.darkMode ? 'dark' : 'light');
    this.aplicarTema();
  }

  private aplicarTema() {
    if (this.darkMode) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  }

  private isNightTime(): boolean {
    const hora = new Date().getHours();
    return hora >= 18 || hora <= 6;
  }

  get isDark(): boolean { return this.darkMode; }
}