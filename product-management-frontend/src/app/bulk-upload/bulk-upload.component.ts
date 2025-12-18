import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../services/api.service';

@Component({
  standalone: true,
  selector: 'app-bulk-upload',
  imports: [CommonModule],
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
    <h2 style="margin:0 0 12px 0;">Bulk Product Upload</h2>

    <div
      style="
        display:flex;
        flex-wrap:wrap;
        gap:12px;
        align-items:center;
        margin-top:12px;
      "
    >
      <input
        type="file"
        accept=".csv"
        (change)="onFileSelect($event)"
        class="file-input"
        style="padding:6px;"
      />

      <button
        class="btn"
        (click)="upload()"
        [disabled]="!selectedFile || isUploading"
        style="
          padding:6px 14px;
          display:flex;
          align-items:center;
          gap:8px;
        "
      >
        <span *ngIf="isUploading" class="spinner" aria-hidden="true"></span>
        <span *ngIf="!isUploading">Upload</span>
      </button>
    </div>

    <p
      *ngIf="message"
      style="
        margin-top:16px;
        font-size:14px;
      "
    >
      {{ message }}
    </p>
  </div>
`
})
export class BulkUploadComponent {
  message = '';
  selectedFile: File | null = null;
  isUploading = false;

  constructor(private api: ApiService) {}

  onFileSelect(event: any) {
    const file: File = event.target.files[0];

    if (!file) {
      this.selectedFile = null;
      return;
    }

    this.selectedFile = file;
    this.message = `Selected file: ${file.name}`;
  }

  /** Upload the currently selected file (if any) */
  upload() {
    if (!this.selectedFile) {
      this.message = 'No file selected';
      return;
    }

    this.isUploading = true;
    this.api.bulkUpload(this.selectedFile).subscribe({
      next: () => {
        this.message = 'Bulk upload successful';
        this.selectedFile = null;
        this.isUploading = false;
      },
      error: () => {
        this.message = 'Bulk upload failed';
        this.isUploading = false;
      }
    });
  }
}
