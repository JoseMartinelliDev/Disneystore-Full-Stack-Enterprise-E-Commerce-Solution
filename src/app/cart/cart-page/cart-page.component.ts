import { Component, OnInit } from '@angular/core';
import { CartService, Cart, CartItem } from '../cart.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { OrderService } from '../../order/order.service';

@Component({
  selector: 'app-cart-page',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './cart-page.component.html',
  styleUrls: ['./cart-page.component.css']
})
export class CartPageComponent implements OnInit {

  cart: Cart | null = null;
  isLoading = true;
  errorMessage = '';

  constructor(
    private cartService: CartService,
    private router: Router,
    private orderService: OrderService
  ) {}

  ngOnInit(): void {
    this.loadCart();
  }

  loadCart(): void {
    this.isLoading = true;
    this.cartService.getCart().subscribe({
      next: (data) => {
        this.cart = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Falha ao buscar carrinho', err);
        if (err.status === 403) {
          this.errorMessage = 'Você precisa estar logado para ver seu carrinho.';
        } else {
          this.errorMessage = 'Não foi possível carregar o carrinho.';
        }
        this.isLoading = false;
      }
    });
  }

  updateQuantity(item: CartItem): void {
    const newQuantity = item.quantity < 1 ? 0 : item.quantity;
    
    if (newQuantity === 0) {
      const wantsToRemove = confirm('Deseja realmente excluir este produto?');

      if (wantsToRemove) {
        this.cartService.setItemInCart(item.product.id, 0).subscribe({
          next: (updatedCart) => { this.cart = updatedCart; },
          error: (err) => alert('Erro ao remover item.')
        });
      } else {
        item.quantity = 1;
      }
    } else {
      this.cartService.setItemInCart(item.product.id, newQuantity).subscribe({
        next: (updatedCart) => {
          this.cart = updatedCart;
        },
        error: (err) => alert('Erro ao atualizar a quantidade.')
      });
    }
  }

  removeItem(productId: number): void {
    const wantsToRemove = confirm('Deseja realmente excluir este produto?');

    if (wantsToRemove) {
      this.cartService.setItemInCart(productId, 0).subscribe({
        next: (updatedCart) => {
          this.cart = updatedCart;
        },
        error: (err) => alert('Erro ao remover item.')
      });
    }
  }
  
  getTotalPrice(): number {
    if (!this.cart || !this.cart.items) {
      return 0;
    }
    return this.cart.items.reduce((total, item) => {
      return total + (item.product.price * item.quantity);
    }, 0);
  }

  proceedToCheckout(): void {
    console.log('A iniciar o checkout...');
    this.isLoading = true;

    this.orderService.checkout().subscribe({
      next: (order) => {
        console.log('Pedido criado com sucesso!', order);
        alert('Compra finalizada com sucesso! Você receberá um boleto no seu email.');
        
        this.cart = null; 
        this.isLoading = false;
        
        this.router.navigate(['/']);
      },
      error: (err) => {
        console.error('Erro no checkout', err);
        alert('Erro ao finalizar a compra. Tente novamente.');
        this.isLoading = false;
      }
    });
  }
}