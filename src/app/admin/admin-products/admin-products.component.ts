import { Component, OnInit } from '@angular/core';
import { ProductService, Product } from '../../products/products.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-admin-products',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-products.component.html',
  styleUrls: ['./admin-products.component.css']
})
export class AdminProductsComponent implements OnInit {

  products: Product[] = [];
  isLoading = true;
  isModalOpen = false;
  
  currentProduct: Product = this.getEmptyProduct();

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.isLoading = true;
    this.productService.getProducts().subscribe({
      next: (data) => {
        this.products = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Falha ao carregar produtos', err);
        this.isLoading = false;
        alert('Erro ao carregar produtos. Verifique o console.');
      }
    });
  }

  getEmptyProduct(): Product {
    return {
      id: 0,
      name: '',
      description: '',
      price: 0,
      stockQuantity: 0,
      imageUrl: '',
      categories: '',
      isAvailable: true
    };
  }

  openCreateModal(): void {
    this.currentProduct = this.getEmptyProduct();
    this.isModalOpen = true;
  }

  openEditModal(product: Product): void {
    this.currentProduct = { ...product };
    this.isModalOpen = true;
  }

  closeModal(): void {
    this.isModalOpen = false;
  }

  onProductSubmit(): void {
    if (this.currentProduct.id) {
      this.productService.updateProduct(this.currentProduct.id, this.currentProduct).subscribe({
        next: () => {
          this.loadProducts();
          this.closeModal();
        },
        error: (err) => console.error('Erro ao atualizar produto', err)
      });
    } else {
      this.productService.createProduct(this.currentProduct).subscribe({
        next: () => {
          this.loadProducts();
          this.closeModal();
        },
        error: (err) => console.error('Erro ao criar produto', err)
      });
    }
  }

  onDeleteProduct(id: number): void {
    if (confirm('Tem a certeza que quer apagar este produto? Esta ação não pode ser desfeita.')) {
      this.productService.deleteProduct(id).subscribe({
        next: () => {
          this.loadProducts();
        },
        error: (err) => console.error('Erro ao apagar produto', err)
      });
    }
  }
}