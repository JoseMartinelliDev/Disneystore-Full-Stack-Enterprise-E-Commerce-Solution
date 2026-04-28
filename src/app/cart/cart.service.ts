import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Product } from '../products/products.service';
export interface CartItem {
  id: number;
  product: Product;
  quantity: number;
}

export interface Cart {
  id: number;
  items: CartItem[];
}
export interface CartItemRequest {
  productId: number;
  quantity: number;
}


@Injectable({
  providedIn: 'root'
})
export class CartService {
  private baseUrl = 'http://localhost:8080/api/cart';

  constructor(private http: HttpClient) { }
  getCart(): Observable<Cart> {
    return this.http.get<Cart>(this.baseUrl);
  }
  setItemInCart(productId: number, quantity: number): Observable<Cart> {
    const requestPayload: CartItemRequest = {
      productId: productId,
      quantity: quantity
    };
    return this.http.post<Cart>(`${this.baseUrl}/item`, requestPayload);
  }
}