import { Routes } from '@angular/router';
import { AppDashboardComponent } from './dashboard/dashboard.component';
import { CategoryComponent } from './category/category.component';

export const PagesRoutes: Routes = [
  {
    path: '',
    component: AppDashboardComponent,
    data: { title: 'Starter Page' }
  },
  {
    path: 'category',
    component: CategoryComponent,
    data: { title: 'Category Page' }
  }
];
