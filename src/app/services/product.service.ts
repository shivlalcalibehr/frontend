import { Injectable, Service } from '@angular/core';
import { API_CONFIG } from './api.config';
import { HttpClient } from '@angular/common/http';
import { ProductApiResponse, ProductRequest, ProductsApiResponse } from '../models/product.model';
import { Observable } from 'rxjs';

@Injectable()

export class ProductService {
    private readonly apiUrl = `${API_CONFIG.baseUrl}/products`;

    constructor(private http:HttpClient){}

    // Get all products
    getProducts(): Observable<ProductsApiResponse> {
        return this.http.get<ProductsApiResponse>(this.apiUrl);
    }

    // Get single product
    getProduct(id: number): Observable<ProductApiResponse> {
        return this.http.get<ProductApiResponse>(`${this.apiUrl}/${id}`);
    }

    // Create product
    createProduct(data: ProductRequest): Observable<ProductApiResponse> {
        return this.http.post<ProductApiResponse>(this.apiUrl, data);
    }

    // Update product
    updateProduct(
        id: number,
        data: Partial<ProductRequest>
    ): Observable<ProductApiResponse> {
        return this.http.put<ProductApiResponse>(`${this.apiUrl}/${id}`, data);
    }

    // Delete product
    deleteProduct(id: number): Observable<ProductApiResponse> {
        return this.http.delete<ProductApiResponse>(`${this.apiUrl}/${id}`);
    }
}
