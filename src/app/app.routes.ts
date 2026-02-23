import { Routes } from '@angular/router';
import { authGuard } from './auth.guard'; // Importe a guarda
import { LoginComponent } from './components/login/login.component';
import { CadastroComponent } from './components/cadastro/cadastro.component';
import { DashboardComponent } from './components//dashboard/dashboard.component';
import { HistoricoComponent } from './components/historico/historico.component';
import { AdminDashboardComponent } from './components/admin-dashboard/admin-dashboard.component';
import { roleGuard } from './guards/role.guard';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'cadastro', component: CadastroComponent },
  { 
    path: 'dashboard', 
    component: DashboardComponent, 
    canActivate: [authGuard] // ADICIONE ESTA LINHA
  },
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { 
    path: 'historico', 
    component: HistoricoComponent, 
    canActivate: [authGuard] 
  },
  { path: 'admin', component: AdminDashboardComponent, canActivate: [authGuard] },

  { 
  path: 'admin', 
  component: AdminDashboardComponent, 
  canActivate: [authGuard, roleGuard] // Precisa estar logado E ser ADMIN
}
];