import { Routes } from '@angular/router';
import { CategoryComponent } from './category/category.component';
import { ProductComponent } from './product/product.component';
import { BulkUploadComponent } from './bulk-upload/bulk-upload.component';
import { ReportsComponent } from './reports/reports.component';

export const routes: Routes = [
  { path: 'categories', component: CategoryComponent },
  { path: 'products', component: ProductComponent },
  { path: 'upload', component: BulkUploadComponent },
  { path: 'reports', component: ReportsComponent },
  { path: '', redirectTo: 'products', pathMatch: 'full' }
];
