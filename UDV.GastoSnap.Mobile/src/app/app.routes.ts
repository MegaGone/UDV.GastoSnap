import type { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  {
    path: 'login',
    loadComponent: () => import('./pages/login/login.page').then((m) => m.LoginPage),
  },
  {
    path: 'register',
    loadComponent: () => import('./pages/register/register.page').then((m) => m.RegisterPage),
  },
  {
    path: 'expenses',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/expenses/expenses.page').then((m) => m.ExpensesPage),
  },
  {
    path: 'expenses/new',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/expense-form/expense-form.page').then((m) => m.ExpenseFormPage),
  },
  { path: '', redirectTo: 'expenses', pathMatch: 'full' },
  { path: '**', redirectTo: 'expenses' },
];
