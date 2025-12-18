import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../services/api.service';

@Component({
  standalone: true,
  selector: 'app-reports',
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
    <h2 style="margin:0 0 12px 0;">Product Reports</h2>

    <div
      style="
        display:flex;
        gap:12px;
        align-items:center;
        margin-top:12px;
      "
    >
      <button
        class="btn"
        (click)="downloadCSV()"
        style="padding:6px 14px;"
      >
        Download CSV
      </button>

      <button
        class="btn secondary"
        (click)="downloadXLSX()"
        style="padding:6px 14px;"
      >
        Download XLSX
      </button>
    </div>
  </div>
`
})
export class ReportsComponent {

  constructor(private api: ApiService) {}

  downloadCSV() {
    this.api.downloadCSV();
  }

  downloadXLSX() {
    this.api.downloadXLSX();
  }
}
