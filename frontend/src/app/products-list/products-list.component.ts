import { Component, OnInit } from '@angular/core';
import { ProductService, Product } from '../services/product.service';
import { CartService } from '../services/cart.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-products-list',
  standalone: false,
  templateUrl: './products-list.component.html',
  styleUrl: './products-list.component.css',
})
export class ProductsListComponent implements OnInit {
  products: Product[] = [];
  isLoading = true;
  error: string | null = null;

  constructor(
    private productService: ProductService,
    private cartService: CartService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.isLoading = true;
    this.error = null;

    this.productService.getProducts().subscribe({
      next: (data) => {
        this.products = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error loading products:', err);
        this.error = 'Failed to load products. Please try again.';
        this.isLoading = false;
      }
    });
  }

  getImageUrl(product: Product): string {
    if (product.imageURL) {
      return this.productService.getImageUrl(product.imageURL);
    }
    return 'https://via.placeholder.com/300x200?text=No+Image';
  }

  addToCart(product: Product): void {
    this.cartService.addToCart(product);
  }

  viewProduct(productId: string): void {
    this.router.navigate(['/product', productId]);
  }
}

