import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface Product {
  id: number;
  name: string;
  description: string;
  imageUrl: string;
  price: number;
  stockQuantity: number;
  isAvailable: boolean;
  categories: string;
}

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private publicUrl = 'http://localhost:8080/api/products';
  private adminUrl = 'http://localhost:8080/api/products/admin';

  constructor(private http: HttpClient) { }

  getProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(this.publicUrl);
  }

  getProductById(id: number): Observable<Product> {
    return this.http.get<Product>(`${this.publicUrl}/${id}`);
  }

  createProduct(product: Product): Observable<Product> {
    return this.http.post<Product>(this.adminUrl, product);
  }

  updateProduct(id: number, product: Product): Observable<Product> {
    return this.http.put<Product>(`${this.adminUrl}/${id}`, product);
  }

  deleteProduct(id: number): Observable<void> {
    return this.http.delete<void>(`${this.adminUrl}/${id}`);
  }
}