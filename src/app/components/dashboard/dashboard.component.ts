import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Subject, takeUntil, combineLatest } from 'rxjs';
import { DataService } from '../../services/data.service';
import { Driver } from '../../models/driver.model';
import { Route, RouteStatus, RoutePriority } from '../../models/route.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="space-y-8">
      <!-- Header -->
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 class="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p class="mt-2 text-gray-600">Manage drivers and routes efficiently</p>
        </div>
        <div class="mt-4 sm:mt-0 flex gap-3">
          <button (click)="navigateToAddDriver()" class="btn btn-primary">
            <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
            </svg>
            Add Driver
          </button>
          <button (click)="navigateToAddRoute()" class="btn btn-secondary">
            <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
            </svg>
            Add Route
          </button>
        </div>
      </div>

      <!-- Search and Filter -->
      <div class="card">
        <div class="flex flex-col sm:flex-row gap-4">
          <div class="flex-1">
            <input
              type="text"
              [(ngModel)]="searchTerm"
              (input)="onSearchChange()"
              placeholder="Search drivers and routes..."
              class="form-input">
          </div>
          <div class="flex gap-2">
            <select [(ngModel)]="statusFilter" (change)="onFilterChange()" class="form-select">
              <option value="">All Status</option>
              <option value="assigned">Assigned</option>
              <option value="unassigned">Unassigned</option>
            </select>
            <select [(ngModel)]="priorityFilter" (change)="onFilterChange()" class="form-select">
              <option value="">All Priorities</option>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
              <option value="urgent">Urgent</option>
            </select>
          </div>
        </div>
      </div>

      <!-- Statistics Cards -->
      <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div class="card">
          <div class="flex items-center">
            <div class="p-3 rounded-full bg-blue-100">
              <svg class="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
              </svg>
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-gray-600">Total Drivers</p>
              <p class="text-2xl font-semibold text-gray-900">{{ totalDrivers }}</p>
            </div>
          </div>
        </div>

        <div class="card">
          <div class="flex items-center">
            <div class="p-3 rounded-full bg-green-100">
              <svg class="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-gray-600">Available Drivers</p>
              <p class="text-2xl font-semibold text-gray-900">{{ availableDrivers }}</p>
            </div>
          </div>
        </div>

        <div class="card">
          <div class="flex items-center">
            <div class="p-3 rounded-full bg-yellow-100">
              <svg class="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"></path>
              </svg>
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-gray-600">Total Routes</p>
              <p class="text-2xl font-semibold text-gray-900">{{ totalRoutes }}</p>
            </div>
          </div>
        </div>

        <div class="card">
          <div class="flex items-center">
            <div class="p-3 rounded-full bg-red-100">
              <svg class="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.732-.833-2.5 0L4.268 18.5c-.77.833.192 2.5 1.732 2.5z"></path>
              </svg>
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-gray-600">Unassigned Routes</p>
              <p class="text-2xl font-semibold text-gray-900">{{ unassignedRoutes }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Main Content Grid -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <!-- Routes Section -->
        <div class="card">
          <div class="flex items-center justify-between mb-6">
            <h2 class="text-xl font-semibold text-gray-900">Routes</h2>
            <span class="text-sm text-gray-500">{{ filteredRoutes.length }} routes</span>
          </div>
          
          <div class="space-y-4">
            <div *ngFor="let route of filteredRoutes" class="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
              <div class="flex items-start justify-between">
                <div class="flex-1">
                  <div class="flex items-center gap-2 mb-2">
                    <h3 class="font-medium text-gray-900">{{ route.name }}</h3>
                    <span [ngClass]="getPriorityBadgeClass(route.priority)" class="status-badge">
                      {{ route.priority | titlecase }}
                    </span>
                  </div>
                  <p class="text-sm text-gray-600 mb-2">{{ route.description }}</p>
                  <div class="flex items-center gap-4 text-sm text-gray-500">
                    <span>{{ route.startLocation }} → {{ route.endLocation }}</span>
                    <span>{{ route.distance }}km</span>
                    <span>{{ route.estimatedDuration }}min</span>
                  </div>
                  <div *ngIf="route.scheduledDate" class="mt-2 text-sm text-gray-500">
                    Scheduled: {{ formatDate(route.scheduledDate) }} {{ route.scheduledTime }}
                  </div>
                </div>
                <div class="flex flex-col items-end gap-2">
                  <span [ngClass]="getStatusBadgeClass(route.status)" class="status-badge">
                    {{ route.status | titlecase }}
                  </span>
                  <div *ngIf="route.assignedDriverName" class="text-sm text-gray-600">
                    Driver: {{ route.assignedDriverName }}
                  </div>
                  <div *ngIf="route.status === 'unassigned'" class="flex gap-1">
                    <select 
                      (change)="assignDriver($event, route.id)"
                      class="form-select text-xs py-1 px-2">
                      <option value="">Assign Driver</option>
                      <option *ngFor="let driver of availableDriversList" [value]="driver.id">
                        {{ driver.name }}
                      </option>
                    </select>
                  </div>
                  <div *ngIf="route.assignedDriverId" class="flex gap-1">
                    <button 
                      (click)="unassignDriver(route.id)"
                      class="btn btn-danger text-xs py-1 px-2">
                      Unassign
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Drivers Section -->
        <div class="card">
          <div class="flex items-center justify-between mb-6">
            <h2 class="text-xl font-semibold text-gray-900">Drivers</h2>
            <span class="text-sm text-gray-500">{{ filteredDrivers.length }} drivers</span>
          </div>
          
          <div class="space-y-4">
            <div *ngFor="let driver of filteredDrivers" class="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
              <div class="flex items-start justify-between">
                <div class="flex-1">
                  <div class="flex items-center gap-2 mb-2">
                    <h3 class="font-medium text-gray-900">{{ driver.name }}</h3>
                    <span [ngClass]="driver.isAvailable ? 'status-available' : 'status-unavailable'" class="status-badge">
                      {{ driver.isAvailable ? 'Available' : 'Unavailable' }}
                    </span>
                  </div>
                  <div class="text-sm text-gray-600 space-y-1">
                    <div>{{ driver.email }}</div>
                    <div>{{ driver.phone }}</div>
                    <div>License: {{ driver.licenseNumber }}</div>
                  </div>
                  <div *ngIf="driver.assignedRoutes.length > 0" class="mt-2">
                    <div class="text-sm text-gray-500">Assigned Routes: {{ driver.assignedRoutes.length }}</div>
                  </div>
                </div>
                <div class="flex flex-col items-end gap-2">
                  <button 
                    (click)="toggleDriverAvailability(driver)"
                    [ngClass]="driver.isAvailable ? 'btn-danger' : 'btn-success'"
                    class="btn text-xs py-1 px-2">
                    {{ driver.isAvailable ? 'Mark Unavailable' : 'Mark Available' }}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .space-y-8 > * + * {
      margin-top: 2rem;
    }
    
    .space-y-4 > * + * {
      margin-top: 1rem;
    }
    
    .space-y-1 > * + * {
      margin-top: 0.25rem;
    }
    
    .flex {
      display: flex;
    }
    
    .flex-col {
      flex-direction: column;
    }
    
    .flex-1 {
      flex: 1 1 0%;
    }
    
    .items-center {
      align-items: center;
    }
    
    .items-start {
      align-items: flex-start;
    }
    
    .justify-between {
      justify-content: space-between;
    }
    
    .gap-2 {
      gap: 0.5rem;
    }
    
    .gap-3 {
      gap: 0.75rem;
    }
    
    .gap-4 {
      gap: 1rem;
    }
    
    .gap-6 {
      gap: 1.5rem;
    }
    
    .gap-8 {
      gap: 2rem;
    }
    
    .grid {
      display: grid;
    }
    
    .grid-cols-1 {
      grid-template-columns: repeat(1, minmax(0, 1fr));
    }
    
    .md\\:grid-cols-4 {
      @media (min-width: 768px) {
        grid-template-columns: repeat(4, minmax(0, 1fr));
      }
    }
    
    .lg\\:grid-cols-2 {
      @media (min-width: 1024px) {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
    }
    
    .mt-2 {
      margin-top: 0.5rem;
    }
    
    .mt-4 {
      margin-top: 1rem;
    }
    
    .mb-2 {
      margin-bottom: 0.5rem;
    }
    
    .mb-6 {
      margin-bottom: 1.5rem;
    }
    
    .ml-4 {
      margin-left: 1rem;
    }
    
    .mr-2 {
      margin-right: 0.5rem;
    }
    
    .p-3 {
      padding: 0.75rem;
    }
    
    .p-4 {
      padding: 1rem;
    }
    
    .py-1 {
      padding-top: 0.25rem;
      padding-bottom: 0.25rem;
    }
    
    .px-2 {
      padding-left: 0.5rem;
      padding-right: 0.5rem;
    }
    
    .text-xs {
      font-size: 0.75rem;
      line-height: 1rem;
    }
    
    .text-sm {
      font-size: 0.875rem;
      line-height: 1.25rem;
    }
    
    .text-xl {
      font-size: 1.25rem;
      line-height: 1.75rem;
    }
    
    .text-2xl {
      font-size: 1.5rem;
      line-height: 2rem;
    }
    
    .text-3xl {
      font-size: 1.875rem;
      line-height: 2.25rem;
    }
    
    .font-medium {
      font-weight: 500;
    }
    
    .font-semibold {
      font-weight: 600;
    }
    
    .font-bold {
      font-weight: 700;
    }
    
    .text-gray-500 {
      color: #6b7280;
    }
    
    .text-gray-600 {
      color: #4b5563;
    }
    
    .text-gray-900 {
      color: #111827;
    }
    
    .text-blue-600 {
      color: #2563eb;
    }
    
    .text-green-600 {
      color: #16a34a;
    }
    
    .text-yellow-600 {
      color: #ca8a04;
    }
    
    .text-red-600 {
      color: #dc2626;
    }
    
    .bg-blue-100 {
      background-color: #dbeafe;
    }
    
    .bg-green-100 {
      background-color: #dcfce7;
    }
    
    .bg-yellow-100 {
      background-color: #fef3c7;
    }
    
    .bg-red-100 {
      background-color: #fee2e2;
    }
    
    .rounded-full {
      border-radius: 9999px;
    }
    
    .rounded-lg {
      border-radius: 0.5rem;
    }
    
    .border {
      border-width: 1px;
    }
    
    .border-gray-200 {
      border-color: #e5e7eb;
    }
    
    .hover\\:shadow-md:hover {
      box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
    }
    
    .transition-shadow {
      transition-property: box-shadow;
      transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
      transition-duration: 150ms;
    }
    
    .w-4 {
      width: 1rem;
    }
    
    .w-6 {
      width: 1.5rem;
    }
    
    .h-4 {
      height: 1rem;
    }
    
    .h-6 {
      height: 1.5rem;
    }
    
    .sm\\:flex-row {
      @media (min-width: 640px) {
        flex-direction: row;
      }
    }
    
    .sm\\:items-center {
      @media (min-width: 640px) {
        align-items: center;
      }
    }
    
    .sm\\:justify-between {
      @media (min-width: 640px) {
        justify-content: space-between;
      }
    }
    
    .sm\\:mt-0 {
      @media (min-width: 640px) {
        margin-top: 0;
      }
    }
  `]
})
export class DashboardComponent implements OnInit, OnDestroy {
  drivers: Driver[] = [];
  routes: Route[] = [];
  filteredDrivers: Driver[] = [];
  filteredRoutes: Route[] = [];
  availableDriversList: Driver[] = [];
  
  searchTerm = '';
  statusFilter = '';
  priorityFilter = '';
  
  totalDrivers = 0;
  availableDrivers = 0;
  totalRoutes = 0;
  unassignedRoutes = 0;
  
  private destroy$ = new Subject<void>();

  constructor(
    private dataService: DataService,
    private router: Router
  ) {}

  ngOnInit(): void {
    combineLatest([
      this.dataService.getDrivers(),
      this.dataService.getRoutes()
    ]).pipe(takeUntil(this.destroy$))
    .subscribe(([drivers, routes]) => {
      this.drivers = drivers;
      this.routes = routes;
      this.updateStatistics();
      this.applyFilters();
    });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private updateStatistics(): void {
    this.totalDrivers = this.drivers.length;
    this.availableDrivers = this.drivers.filter(d => d.isAvailable).length;
    this.totalRoutes = this.routes.length;
    this.unassignedRoutes = this.routes.filter(r => r.status === RouteStatus.UNASSIGNED).length;
    this.availableDriversList = this.drivers.filter(d => d.isAvailable);
  }

  onSearchChange(): void {
    this.applyFilters();
  }

  onFilterChange(): void {
    this.applyFilters();
  }

  private applyFilters(): void {
    let filteredDrivers = [...this.drivers];
    let filteredRoutes = [...this.routes];

    // Apply search filter
    if (this.searchTerm) {
      const searchLower = this.searchTerm.toLowerCase();
      filteredDrivers = filteredDrivers.filter(driver =>
        driver.name.toLowerCase().includes(searchLower) ||
        driver.email.toLowerCase().includes(searchLower) ||
        driver.phone.includes(searchLower)
      );
      filteredRoutes = filteredRoutes.filter(route =>
        route.name.toLowerCase().includes(searchLower) ||
        route.description.toLowerCase().includes(searchLower) ||
        route.startLocation.toLowerCase().includes(searchLower) ||
        route.endLocation.toLowerCase().includes(searchLower) ||
        (route.assignedDriverName && route.assignedDriverName.toLowerCase().includes(searchLower))
      );
    }

    // Apply status filter
    if (this.statusFilter) {
      filteredRoutes = filteredRoutes.filter(route => route.status === this.statusFilter);
    }

    // Apply priority filter
    if (this.priorityFilter) {
      filteredRoutes = filteredRoutes.filter(route => route.priority === this.priorityFilter);
    }

    this.filteredDrivers = filteredDrivers;
    this.filteredRoutes = filteredRoutes;
  }

  assignDriver(event: Event, routeId: string): void {
    const target = event.target as HTMLSelectElement;
    const driverId = target.value;
    
    if (driverId) {
      this.dataService.assignDriverToRoute(routeId, driverId);
      target.value = ''; // Reset select
    }
  }

  unassignDriver(routeId: string): void {
    this.dataService.unassignDriverFromRoute(routeId);
  }

  toggleDriverAvailability(driver: Driver): void {
    this.dataService.updateDriver({
      id: driver.id,
      isAvailable: !driver.isAvailable
    });
  }

  getStatusBadgeClass(status: RouteStatus): string {
    switch (status) {
      case RouteStatus.ASSIGNED:
        return 'status-assigned';
      case RouteStatus.UNASSIGNED:
        return 'status-unassigned';
      default:
        return 'status-unassigned';
    }
  }

  getPriorityBadgeClass(priority: RoutePriority): string {
    switch (priority) {
      case RoutePriority.LOW:
        return 'bg-gray-100 text-gray-800';
      case RoutePriority.MEDIUM:
        return 'bg-yellow-100 text-yellow-800';
      case RoutePriority.HIGH:
        return 'bg-orange-100 text-orange-800';
      case RoutePriority.URGENT:
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  }

  formatDate(dateString: string): string {
    return new Date(dateString).toLocaleDateString();
  }

  navigateToAddDriver(): void {
    this.router.navigate(['/drivers']);
  }

  navigateToAddRoute(): void {
    this.router.navigate(['/routes']);
  }
}
