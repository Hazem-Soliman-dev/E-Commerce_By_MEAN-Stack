import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface Product {
  _id: string;
  name: string;
  desc: string;
  price: number;
  quantity: number;
  imageURL: string;
  category: {
    _id: string;
    name: string;
  };
  status: string;
}

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private readonly apiUrl = `${environment.apiUrl}/product`;
  private readonly uploadUrl = `${environment.apiUrl}/images/`;

  constructor(private _http: HttpClient) {}

  getProducts(): Observable<Product[]> {
    return this._http.get<Product[]>(this.apiUrl);
  }

  getProductDetails(productId: string): Observable<Product> {
    return this._http.get<Product>(`${this.apiUrl}/${productId}`);
  }

  addProduct(product: FormData, token: string): Observable<Product> {
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
    });
    return this._http.post<Product>(this.apiUrl, product, { headers });
  }

  updateProduct(productId: string, product: FormData, token: string): Observable<Product> {
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
    });
    return this._http.put<Product>(`${this.apiUrl}/${productId}`, product, { headers });
  }

  deleteProduct(productId: string, token: string): Observable<void> {
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
    });
    return this._http.delete<void>(`${this.apiUrl}/${productId}`, { headers });
  }

  getImageUrl(imageName: string): string {
    return `${this.uploadUrl}${imageName}`;
  }
}

