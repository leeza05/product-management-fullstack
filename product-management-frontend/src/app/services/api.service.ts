import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private baseUrl = 'http://localhost:3000';

  constructor(private http: HttpClient) {}

  // Categories
  createCategory(name: string) {
    return this.http.post(`${this.baseUrl}/categories`, { name });
  }

  getCategories() {
    return this.http.get<any[]>(`${this.baseUrl}/categories`);
  }

  updateCategory(id: number, body: any) {
    return this.http.put(`${this.baseUrl}/categories/${id}`, body);
  }

  deleteCategory(id: number) {
    return this.http.delete(`${this.baseUrl}/categories/${id}`);
  }

  // Products
  createProduct(data: any) {
    return this.http.post(`${this.baseUrl}/products`, data);
  }

  getProducts(params: any) {
    let httpParams = new HttpParams();
    Object.keys(params).forEach(key => {
      if (params[key]) {
        httpParams = httpParams.set(key, params[key]);
      }
    });

    return this.http.get(`${this.baseUrl}/products/list`, { params: httpParams });
  }

  
    updateProduct(id: number, body: any) {
      return this.http.put(`${this.baseUrl}/products/${id}`, body);
    }

    deleteProduct(id: number) {
      return this.http.delete(`${this.baseUrl}/products/${id}`);
    }

  // Bulk upload
  bulkUpload(file: File) {
    const formData = new FormData();
    formData.append('file', file);
    return this.http.post(`${this.baseUrl}/products/upload`, formData);
  }

  // Reports
  downloadCSV() {
    window.open(`${this.baseUrl}/reports/products/csv`);
  }

  downloadXLSX() {
    window.open(`${this.baseUrl}/reports/products/xlsx`);
  }
}
