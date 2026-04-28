import { Component, OnInit } from '@angular/core';
import { OrderService } from '../order.service';
import { CommonModule } from '@angular/common';

// Vamos definir as interfaces para os nossos pedidos
// (Isto ajuda o TypeScript)
export interface OrderItem {
  id: number;
  productId: number;
  quantity: number;
  productName: string; // O nome "congelado"
  unitPriceAtPurchase: number; // O preço "congelado"
}

export interface Order {
  id: number;
  status: string;
  totalPrice: number;
  orderDate: string; // O backend envia como string
  items: OrderItem[];
}

@Component({
  selector: 'app-order-history',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './order-history.component.html',
  styleUrls: ['./order-history.component.css']
})
export class OrderHistoryComponent implements OnInit {

  orders: Order[] = [];
  isLoading = true;
  errorMessage = '';

  constructor(private orderService: OrderService) {}

  ngOnInit(): void {
    this.isLoading = true;
    this.orderService.getOrders().subscribe({
      next: (data) => {
        this.orders = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Falha ao buscar histórico de pedidos', err);
        if (err.status === 403) {
          this.errorMessage = 'Você precisa estar logado para ver seus pedidos.';
        } else {
          this.errorMessage = 'Não foi possível carregar o histórico.';
        }
        this.isLoading = false;
      }
    });
  }
}