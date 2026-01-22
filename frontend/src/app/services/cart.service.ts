import { Injectable } from '@angular/core';
import { Product } from './product.service';

export interface CartItem extends Omit<Product, 'category' | 'status'> {
  count: number;
}

@Injectable({
  providedIn: 'root',
})
export class CartService {
  private items: CartItem[] = [];
  private readonly STORAGE_KEY = 'cart_items';

  constructor() {
    this.loadFromStorage();
  }

  private loadFromStorage(): void {
    const saved = localStorage.getItem(this.STORAGE_KEY);
    if (saved) {
      try {
        this.items = JSON.parse(saved);
      } catch {
        this.items = [];
      }
    }
  }

  private saveToStorage(): void {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.items));
  }

  getCartItems(): CartItem[] {
    return this.items;
  }

  addToCart(product: Product | CartItem): void {
    const existingItem = this.items.find(i => i._id === product._id);
    if (existingItem) {
      existingItem.count += 1;
    } else {
      this.items.push({
        _id: product._id,
        name: product.name,
        desc: product.desc,
        price: product.price,
        quantity: product.quantity,
        imageURL: product.imageURL,
        count: 1
      });
    }
    this.saveToStorage();
  }

  removeFromCart(id: string): void {
    this.items = this.items.filter(item => item._id !== id);
    this.saveToStorage();
  }

  updateQuantity(id: string, count: number): void {
    const item = this.items.find(i => i._id === id);
    if (item) {
      item.count = count;
      if (item.count <= 0) {
        this.removeFromCart(id);
      } else {
        this.saveToStorage();
      }
    }
  }

  clearCart(): void {
    this.items = [];
    this.saveToStorage();
  }

  getTotalPrice(): number {
    return this.items.reduce((total, item) => total + item.price * item.count, 0);
  }

  getCartCount(): number {
    return this.items.reduce((total, item) => total + item.count, 0);
  }
}


