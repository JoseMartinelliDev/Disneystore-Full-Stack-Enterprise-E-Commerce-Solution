import { Component, OnInit } from '@angular/core';
import { ProductService, Product } from '../products/products.service';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {

  featuredProducts: Product[] = [];
  isLoading = true;

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.productService.getProducts().subscribe({
      next: (data) => {
        this.featuredProducts = data.slice(0, 4);
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Falha ao buscar produtos em destaque', err);
        this.isLoading = false;
      }
    });
  }
}