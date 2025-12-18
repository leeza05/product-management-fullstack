import { Component } from '@angular/core';
import { ApiService } from '../services/api.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  standalone: true,
  selector: 'app-category',
  imports: [CommonModule, FormsModule],
template: `
  <div
    class="card"
    style="
      max-width:60%;
      margin-left:auto;
      margin-right:auto;
      margin-bottom:24px;
    "
  >
    <h2 style="margin:0 0 12px 0;">Categories</h2>

    <!-- Success message -->
    <p *ngIf="message" style="margin:8px 0; color:#1d7a01;">
      {{ message }}
    </p>

    <!-- Add Category -->
    <div
      style="
        display:flex;
        flex-wrap:wrap;
        gap:12px;
        align-items:flex-start;
        margin-top:12px;
      "
    >
      <input
        type="text"
        placeholder="Category name"
        [(ngModel)]="name"
        style="
          flex:1;
          min-width:220px;
          padding:6px;
          text-align:left;
        "
      />

      <button
        class="btn"
        (click)="add()"
        [disabled]="!name"
        style="padding:6px 14px;"
      >
        Add Category
      </button>

      <span *ngIf="loading" class="spinner" aria-hidden="true"></span>
    </div>

    <!-- Category List -->
    <div style="margin-top:20px;">
      <table
        class="table"
        *ngIf="!loading && categories.length > 0"
        style="width:100%;"
      >
        <thead>
          <tr>
            <th style="padding:6px; text-align:left;">Category Name</th>
            <th style="padding:6px; width:200px;">Actions</th>
          </tr>
        </thead>

        <tbody>
          <tr *ngFor="let c of categories">
            <td style="padding:6px;">
              <input
                type="text"
                [(ngModel)]="c.name"
                style="padding:6px; width:100%; text-align:left;"
              />
            </td>

            <td style="padding:6px;">
              <!-- Normal actions -->
              <ng-container *ngIf="confirmDeleteId !== c.id">
                <button
                  class="btn secondary"
                  (click)="updateCategory(c)"
                  style="padding:6px 10px;"
                >
                  Update
                </button>

                <button
                  class="btn"
                  (click)="askDelete(c.id)"
                  style="padding:6px 10px; margin-left:6px;"
                >
                  Delete
                </button>
              </ng-container>

              <!-- Confirm delete -->
              <ng-container *ngIf="confirmDeleteId === c.id">
                <span style="margin-right:8px; font-size:17px; margin-left:10px;">
                  Delete?
                </span>

                <button
                  class="btn"
                  (click)="deleteCategory(c.id)"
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
        *ngIf="!loading && categories.length === 0"
        class="empty"
        style="margin-top:24px;"
      >
        No categories yet.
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
        <span>Loading categories…</span>
      </div>
    </div>
  </div>
`
})
export class CategoryComponent {
  name = '';
  categories: any[] = [];
  loading = false;
  confirmDeleteId: number | null = null;
  message = '';

  constructor(private api: ApiService) {
    this.load();
  }

  load() {
    this.loading = true;
    this.api.getCategories().subscribe({
      next: (res: any) => {
        this.categories = res || [];
        this.loading = false;
      },
      error: () => {
        this.categories = [];
        this.loading = false;
      },
    });
  }

  add() {
    if (!this.name) return;

    this.api.createCategory(this.name).subscribe(() => {
      this.name = '';
      this.load();
    });
  }

  updateCategory(category: any) {
    if (!category.name) return;

    this.api
      .updateCategory(category.id, { name: category.name })
      .subscribe(() => {
        this.message = 'Category updated successfully';
        this.autoClearMessage();
        this.load();
      });
  }

  askDelete(id: number) {
    this.confirmDeleteId = id;
  }

  cancelDelete() {
    this.confirmDeleteId = null;
  }

  deleteCategory(id: number) {
    this.api.deleteCategory(id).subscribe(() => {
      this.message = 'Category deleted successfully';
      this.confirmDeleteId = null;
      this.autoClearMessage();
      this.load();
    });
  }

  autoClearMessage() {
    setTimeout(() => (this.message = ''), 3000);
  }
}
