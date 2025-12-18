import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../services/api.service';

@Component({
  standalone: true,
  selector: 'app-product',
  imports: [CommonModule, FormsModule],
  template: `
    <!-- Add Product -->
    <div
      class="card"
      style="margin-bottom:24px; max-width:60%; margin-left:auto; margin-right:auto;"
    >
      <h2 style="margin:0 0 12px 0;">Products</h2>

      <!-- Success message -->
      <p *ngIf="message" style="margin:8px 0; color:#1d7a01;">
        {{ message }}
      </p>

      <div
        style="
        display:flex;
        flex-wrap:wrap;
        gap:12px;
        margin-top:12px;
        align-items:flex-start;
      "
      >
        <input
          type="text"
          placeholder="Product name"
          [(ngModel)]="product.name"
          style="flex:1; min-width:180px; padding:6px; text-align:left;"
        />

        <input
          type="number"
          placeholder="Price"
          [(ngModel)]="product.price"
          style="width:120px; padding:6px; text-align:left;"
        />

        <select
          [(ngModel)]="product.categoryId"
          style="min-width:160px; padding:6px; text-align:left;"
        >
          <option value="">Select category</option>
          <option *ngFor="let c of categories" [value]="c.id">
            {{ c.name }}
          </option>
        </select>

        <button
          class="btn"
          (click)="add()"
          [disabled]="!product.name || !product.price || !product.categoryId"
          style="padding:6px 14px; white-space:nowrap;"
        >
          Add Product
        </button>
      </div>
    </div>

    <!-- Filters & List -->
    <div
      class="card"
      style="max-width:60%; margin-left:auto; margin-right:auto;"
    >
      <div
        style="
        display:flex;
        flex-wrap:wrap;
        gap:12px;
        align-items:flex-start;
        margin-bottom:16px;
      "
      >
        <input
          type="text"
          placeholder="Search product or category"
          [(ngModel)]="search"
          style="flex:1; min-width:220px; padding:6px; text-align:left;"
        />

        <select
          [(ngModel)]="sort"
          style="width:120px; padding:6px; text-align:left;"
        >
          <option value="asc">Price ↑</option>
          <option value="desc">Price ↓</option>
        </select>

        <button
          class="btn secondary"
          (click)="load(1)"
          style="padding:6px 14px;"
        >
          Apply
        </button>

        <span *ngIf="loading" class="spinner" aria-hidden="true"></span>
      </div>

      <div>
        <table
          class="table"
          *ngIf="!loading && products.length"
          style="margin-top:8px; width:100%;"
        >
          <thead>
            <tr>
              <th style="padding:6px; text-align:left;">Name</th>
              <th style="padding:6px; width:120px; text-align:left;">Price</th>
              <th style="padding:6px; text-align:left;">Category</th>
              <th style="padding:6px; width:220px;">Actions</th>
            </tr>
          </thead>

          <tbody>
            <tr *ngFor="let p of products">
              <td style="padding:6px;">
                <input
                  type="text"
                  [(ngModel)]="p.name"
                  style="padding:6px; width:100%; text-align:left;"
                />
              </td>

              <td style="padding:6px;">
                <input
                  type="number"
                  [(ngModel)]="p.price"
                  style="padding:6px; width:100px; text-align:left;"
                />
              </td>

              <td style="padding:6px;">
                <select
                  [(ngModel)]="p.categoryId"
                  style="padding:6px; min-width:140px; text-align:left;"
                >
                  <option *ngFor="let c of categories" [value]="c.id">
                    {{ c.name }}
                  </option>
                </select>
              </td>

              <td style="padding:6px;">
                <!-- Normal actions -->
                <ng-container *ngIf="confirmDeleteId !== p.id">
                  <button
                    class="btn secondary"
                    (click)="updateProduct(p)"
                    style="padding:6px 10px;"
                  >
                    Update
                  </button>

                  <button
                    class="btn"
                    (click)="askDelete(p.id)"
                    style="padding:6px 10px; margin-left:6px;"
                  >
                    Delete
                  </button>
                </ng-container>

                <!-- Confirm delete -->
                <ng-container *ngIf="confirmDeleteId === p.id">
                  <span
                    style="margin-right:8px; font-size:17px; margin-left:10px;"
                  >
                    Delete?
                  </span>

                  <button
                    class="btn"
                    (click)="deleteProduct(p.id)"
                    style="padding:6px 10px;"
                  >
                    Yes
                  </button>

                  <button
                    class="btn secondary"
                    (click)="cancelDelete()"
                    style="padding:6px 10px; margin-left:6px;"
                  >
                    Cancel
                  </button>
                </ng-container>
              </td>
            </tr>
          </tbody>
        </table>

        <div
          *ngIf="!loading && !products.length"
          class="empty"
          style="margin-top:24px;"
        >
          No products found.
        </div>

        <div
          *ngIf="loading"
          class="empty"
          style="
          margin-top:24px;
          display:flex;
          align-items:center;
          gap:8px;
        "
        >
          <span class="spinner"></span>
          <span>Loading products…</span>
        </div>
        <!-- Pagination -->
<div
  *ngIf="!loading && totalPages > 1"
  style="
    margin-top:16px;
    display:flex;
    justify-content:flex-end;
    align-items:center;
    gap:12px;
  "
>
  <button
    class="btn secondary"
    (click)="prevPage()"
    [disabled]="currentPage === 1"
    style="padding:6px 12px;"
  >
    Prev
  </button>

  <span style="font-size:13px;">
    Page {{ currentPage }} of {{ totalPages }}
  </span>

  <button
    class="btn secondary"
    (click)="nextPage()"
    [disabled]="currentPage === totalPages"
    style="padding:6px 12px;"
  >
    Next
  </button>
</div>
      </div>
    </div>
  `,
})
export class ProductComponent {
  categories: any[] = [];
  products: any[] = [];

  search = '';
  sort = 'asc';
  loading = false;
  confirmDeleteId: number | null = null;
  message = '';
  currentPage = 1;
totalPages = 1;
limit = 10;

  product = {
    name: '',
    price: null as number | null,
    categoryId: '',
  };

  constructor(private api: ApiService) {
    this.loadCategories();
    this.load();
  }

  private loadCategories() {
    this.api.getCategories().subscribe({
      next: (res) => (this.categories = res),
      error: () => (this.categories = []),
    });
  }

  add() {
    if (!this.product.name || !this.product.price || !this.product.categoryId) {
      return;
    }

    this.api.createProduct(this.product).subscribe({
      next: () => {
        this.resetForm();
        this.load();
      },
    });
  }

load(page: number = this.currentPage) {
  this.loading = true;
  this.currentPage = page;

  this.api.getProducts({
    page: this.currentPage,
    limit: this.limit,
    search: this.search,
    sort: this.sort
  }).subscribe({
    next: (res: any) => {
      this.products = res.data || [];
      this.totalPages = res.totalPages || 1;
      this.loading = false;
    },
    error: () => {
      this.products = [];
      this.loading = false;
    }
  });
}

  updateProduct(product: any) {
    if (!product.name || !product.price || !product.categoryId) return;

    this.api
      .updateProduct(product.id, {
        name: product.name,
        price: product.price,
        categoryId: product.categoryId,
      })
      .subscribe(() => {
        this.load();
      });
  }

  deleteProduct(id: number) {
    this.api.deleteProduct(id).subscribe(() => {
      this.load();
    });
  }

  askDelete(id: number) {
    this.confirmDeleteId = id;
  }

  cancelDelete() {
    this.confirmDeleteId = null;
  }

  autoClearMessage() {
    setTimeout(() => (this.message = ''), 3000);
  }

  private resetForm() {
    this.product = {
      name: '',
      price: null,
      categoryId: '',
    };
  }

  nextPage() {
  if (this.currentPage < this.totalPages) {
    this.load(this.currentPage + 1);
  }
}

prevPage() {
  if (this.currentPage > 1) {
    this.load(this.currentPage - 1);
  }
}
}