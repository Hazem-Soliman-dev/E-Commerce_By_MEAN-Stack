import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductService, Product } from '../../services/product.service';

@Component({
  selector: 'app-product-details',
  standalone: false,
  templateUrl: './product-details.component.html',
  styleUrl: './product-details.component.css'
})
export class ProductDetailsComponent implements OnInit {
  product: Product | null = null;

  constructor(
    private productService: ProductService,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    const productId = this.route.snapshot.paramMap.get('id');
    if (productId) {
      this.productService.getProductDetails(productId).subscribe({
        next: (data) => (this.product = data),
        error: (err) => console.error('Error fetching product details:', err),
      });
    }
  }

  getImageUrl(): string {
    if (this.product?.imageURL) {
      return this.productService.getImageUrl(this.product.imageURL);
    }
    return 'https://via.placeholder.com/400x300?text=No+Image';
  }

  goBack(): void {
    window.history.back();
  }
}


