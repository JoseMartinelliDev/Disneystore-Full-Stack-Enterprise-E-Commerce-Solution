import { Component, OnInit } from '@angular/core';
import { ProductService, Product } from '../products.service';
import { CommonModule } from '@angular/common';
import { CartService } from '../../cart/cart.service';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.css']
})
export class ProductsComponent implements OnInit {

  allProducts: Product[] = [];
  filteredProducts: Product[] = [];
  
  isLoading = true;
  errorMessage = '';

  constructor(
    private productService: ProductService,
    private cartService: CartService
  ) {}

  ngOnInit(): void {
    this.productService.getProducts().subscribe({
      next: (data) => {
        this.allProducts = data;
        this.filteredProducts = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Falha ao buscar produtos', err);
        this.errorMessage = 'Não foi possível carregar os produtos. Tente novamente mais tarde.';
        this.isLoading = false;
      }
    });
  }

  filterByCategory(category: string): void {
    if (category === 'ALL') {
      this.filteredProducts = this.allProducts;
    } else {
      this.filteredProducts = this.allProducts.filter(product =>
        product.categories && product.categories.includes(category)
      );
    }
  }

  addToCart(productId: number): void {
    console.log('Adicionando produto ao carrinho:', productId);
    
    this.cartService.setItemInCart(productId, 1).subscribe({
      next: (cart) => {
        console.log('Produto adicionado! Carrinho atual:', cart);
        alert('Produto adicionado ao carrinho com sucesso!');
      },
      error: (err) => {
        console.error('Erro ao adicionar ao carrinho', err);
        if (err.status === 403) {
          alert('Você precisa fazer login para adicionar itens ao carrinho!');
        } else {
          alert('Erro ao adicionar produto. Tente novamente.');
        }
      }
    });
  }
}