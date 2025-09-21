import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/dashboard',
    pathMatch: 'full'
  },
  {
    path: 'dashboard',
    loadComponent: () => import('./components/dashboard/dashboard.component').then(m => m.DashboardComponent)
  },
  {
    path: 'drivers',
    loadComponent: () => import('./components/driver-form/driver-form.component').then(m => m.DriverFormComponent)
  },
  {
    path: 'routes',
    loadComponent: () => import('./components/route-form/route-form.component').then(m => m.RouteFormComponent)
  },
  {
    path: 'calendar',
    loadComponent: () => import('./components/calendar/calendar.component').then(m => m.CalendarComponent)
  }
];

