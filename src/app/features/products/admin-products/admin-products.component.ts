
import { Component, OnInit, signal } from '@angular/core';
import { Product } from '../../../models/product.model';
import { ProductService } from '../../../services/product.service';

@Component({
  selector: 'app-admin-products',
  standalone: false,
  templateUrl: './admin-products.component.html',
  styleUrl: './admin-products.component.scss'
})
export class AdminProductsComponent implements OnInit {

  products = signal<Product[]>([]);
  loading = signal<boolean>(false);
  errorMessage = signal<string>('');

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.loading.set(true);
    this.errorMessage.set('');

    this.productService.getProducts().subscribe({
      next: (response) => {
        this.products.set(response.data);
        this.loading.set(false);

        console.log('Products loaded:', response.data);
      },
      error: (error) => {
        console.error('Products API error:', error);

        this.errorMessage.set(
          error.error?.message || 'Unable to load products.'
        );

        this.loading.set(false);
      }
    });
  }
}
