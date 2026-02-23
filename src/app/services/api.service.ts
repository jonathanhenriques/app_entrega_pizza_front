import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  // Endereço padrão do seu Spring Boot
  private readonly API_URL = 'http://localhost:8080/api';

  constructor(private http: HttpClient) { }

  // Consome o endpoint GET /api/pedidos/disponiveis-para-entrega do seu PedidoController
  getPedidosDisponiveis(): Observable<any[]> {
    return this.http.get<any[]>(`${this.API_URL}/pedidos/disponiveis-para-entrega`);
  }

  // Consome o endpoint PUT /api/pedidos/pegar-entrega/{idPedido}/{idMotoboy}
  pegarEntrega(idPedido: string, idMotoboy: string): Observable<any> {
    return this.http.put(`${this.API_URL}/pedidos/pegar-entrega/${idPedido}/${idMotoboy}`, {});
  }

  // Adicione este método dentro da classe ApiService
  getMinhasEntregas(idMotoboy: string): Observable<any[]> {
    return this.http.get<any[]>(`${this.API_URL}/pedidos/minhas-entregas-atuais/${idMotoboy}`);
  }

  // O método finalizar já existe no PedidoController [cite: 149]
  finalizarEntrega(idPedido: string): Observable<any> {
    return this.http.put(`${this.API_URL}/pedidos/finalizar-entrega/${idPedido}`, {});
  }

  // Adicione este método dentro da classe ApiService
  login(credentials: any): Observable<any> {
    // Verifique se a URL está exatamente como no seu AuthenticationController do Java
    return this.http.post('http://localhost:8080/auth/login', credentials);
  }

  // Adicione este método ao seu src/app/services/api.service.ts
  registrarUsuario(dados: any): Observable<any> {
    return this.http.post('http://localhost:8080/auth/register', dados);
  }

  getGanhosDia(idMotoboy: string): Observable<any> {
    return this.http.get(`${this.API_URL}/motoboys/${idMotoboy}/ganhos-dia`);
  }

  // Adicione este método ao seu src/app/services/api.service.ts
  getHistoricoMotoboy(idMotoboy: string): Observable<any[]> {
    // Consome o endpoint GET /api/pedidos/historico/{idMotoboy} do seu PedidoController
    return this.http.get<any[]>(`${this.API_URL}/pedidos/historico/${idMotoboy}`);
  }

  // No api.service.ts
  registrarNovoPedido(pedido: any): Observable<any> {
    return this.http.post(`${this.API_URL}/pedidos/novo`, pedido);
  }

  // Busca o faturamento total do dia atual
getFaturamentoHoje(): Observable<number> {
  const hoje = new Date().toISOString().split('T')[0];
  // O seu backend espera LocalDateTime, então mandamos o início e fim do dia
  return this.http.get<number>(`${this.API_URL}/pedidos/faturamento?inicio=${hoje}T00:00:00&fim=${hoje}T23:59:59`);
}

// Busca pedidos que estão na fila há muito tempo
  getPedidosAtrasados(): Observable<any[]> {
    return this.http.get<any[]>(`${this.API_URL}/pedidos/atrasados`);
  }

  // Busca a lista de motoboys que não estão em rota no momento
  getMotoboysLivres(): Observable<any[]> {
    // Consome o endpoint que utiliza a query @Query no MotoboyRepository 
    return this.http.get<any[]>(`${this.API_URL}/motoboys/livres`);
  }

  // No api.service.ts
  getEstimativaLogistica(origem: string, destino: string): Observable<any> {
    // Usaremos o OSRM (Open Source Routing Machine) que é gratuito
    const url = `https://router.project-osrm.org/route/v1/driving/${origem};${destino}?overview=false`;
    return this.http.get(url);
  }


  getTodosPedidos(): Observable<any> {
    return this.http.get(`${this.API_URL}/pedidos`);
  }

  // Novo método para o Admin
  cancelarPedido(id: string): Observable<void> {
    // Utiliza o ID do pedido para marcar como CANCELADO no backend
    return this.http.delete<void>(`${this.API_URL}/pedidos/${id}`);
  }

  getEficienciaMotoboys(): Observable<any[]> {
    return this.http.get<any[]>(`${this.API_URL}/pedidos/ranking-eficiencia`);
  }



}
