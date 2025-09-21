import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subject, takeUntil, combineLatest } from 'rxjs';
import { DataService } from '../../services/data.service';
import { Driver } from '../../models/driver.model';
import { Route, RouteStatus } from '../../models/route.model';

interface CalendarDay {
  date: Date;
  isCurrentMonth: boolean;
  isToday: boolean;
  drivers: Driver[];
  routes: Route[];
}

@Component({
  selector: 'app-calendar',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="space-y-6">
      <!-- Header -->
      <div class="flex items-center justify-between">
        <div>
          <h1 class="text-3xl font-bold text-gray-900">Driver Availability Calendar</h1>
          <p class="mt-2 text-gray-600">View driver availability and route assignments by date</p>
        </div>
        <div class="flex items-center gap-4">
          <button (click)="previousMonth()" class="btn btn-secondary">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path>
            </svg>
          </button>
          <h2 class="text-xl font-semibold text-gray-900 min-w-[200px] text-center">
            {{ currentMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' }) }}
          </h2>
          <button (click)="nextMonth()" class="btn btn-secondary">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
            </svg>
          </button>
        </div>
      </div>

      <!-- Legend -->
      <div class="card">
        <div class="flex flex-wrap gap-6">
          <div class="flex items-center gap-2">
            <div class="w-4 h-4 bg-green-100 border border-green-300 rounded"></div>
            <span class="text-sm text-gray-600">Available Driver</span>
          </div>
          <div class="flex items-center gap-2">
            <div class="w-4 h-4 bg-red-100 border border-red-300 rounded"></div>
            <span class="text-sm text-gray-600">Unavailable Driver</span>
          </div>
          <div class="flex items-center gap-2">
            <div class="w-4 h-4 bg-blue-100 border border-blue-300 rounded"></div>
            <span class="text-sm text-gray-600">Assigned Route</span>
          </div>
          <div class="flex items-center gap-2">
            <div class="w-4 h-4 bg-yellow-100 border border-yellow-300 rounded"></div>
            <span class="text-sm text-gray-600">Unassigned Route</span>
          </div>
        </div>
      </div>

      <!-- Calendar Grid -->
      <div class="card">
        <div class="grid grid-cols-7 gap-px bg-gray-200">
          <!-- Day Headers -->
          <div *ngFor="let day of dayHeaders" class="bg-gray-50 p-3 text-center text-sm font-medium text-gray-700">
            {{ day }}
          </div>
          
          <!-- Calendar Days -->
          <div 
            *ngFor="let day of calendarDays" 
            class="bg-white p-2 min-h-[120px] border-r border-b border-gray-200"
            [class.bg-gray-50]="!day.isCurrentMonth"
            [class.border-blue-500]="day.isToday">
            
            <!-- Date Number -->
            <div class="flex items-center justify-between mb-2">
              <span 
                class="text-sm font-medium"
                [class.text-gray-900]="day.isCurrentMonth"
                [class.text-gray-400]="!day.isCurrentMonth"
                [class.text-blue-600]="day.isToday">
                {{ day.date.getDate() }}
              </span>
              <span *ngIf="day.isToday" class="w-2 h-2 bg-blue-500 rounded-full"></span>
            </div>
            
            <!-- Driver Availability -->
            <div class="space-y-1">
              <div *ngFor="let driver of day.drivers" 
                   class="text-xs p-1 rounded truncate"
                   [class.bg-green-100]="driver.isAvailable"
                   [class.bg-red-100]="!driver.isAvailable"
                   [class.text-green-800]="driver.isAvailable"
                   [class.text-red-800]="!driver.isAvailable">
                <div class="font-medium">{{ driver.name }}</div>
                <div class="text-xs opacity-75">
                  {{ driver.isAvailable ? 'Available' : 'Unavailable' }}
                </div>
              </div>
            </div>
            
            <!-- Routes -->
            <div class="space-y-1 mt-2">
              <div *ngFor="let route of day.routes" 
                   class="text-xs p-1 rounded truncate"
                   [class.bg-blue-100]="route.status === 'assigned'"
                   [class.bg-yellow-100]="route.status === 'unassigned'"
                   [class.text-blue-800]="route.status === 'assigned'"
                   [class.text-yellow-800]="route.status === 'unassigned'">
                <div class="font-medium">{{ route.name }}</div>
                <div class="text-xs opacity-75">
                  {{ route.assignedDriverName || 'Unassigned' }}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Driver List -->
      <div class="card">
        <h3 class="text-lg font-semibold text-gray-900 mb-4">Driver Details</h3>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div *ngFor="let driver of drivers" class="border border-gray-200 rounded-lg p-4">
            <div class="flex items-center gap-2 mb-2">
              <h4 class="font-medium text-gray-900">{{ driver.name }}</h4>
              <span 
                [class]="driver.isAvailable ? 'status-available' : 'status-unavailable'" 
                class="status-badge">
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
        </div>
      </div>
    </div>
  `,
  styles: [`
    .space-y-6 > * + * {
      margin-top: 1.5rem;
    }
    
    .space-y-1 > * + * {
      margin-top: 0.25rem;
    }
    
    .space-y-2 > * + * {
      margin-top: 0.5rem;
    }
    
    .flex {
      display: flex;
    }
    
    .items-center {
      align-items: center;
    }
    
    .justify-between {
      justify-content: space-between;
    }
    
    .gap-2 {
      gap: 0.5rem;
    }
    
    .gap-4 {
      gap: 1rem;
    }
    
    .gap-6 {
      gap: 1.5rem;
    }
    
    .gap-px {
      gap: 1px;
    }
    
    .grid {
      display: grid;
    }
    
    .grid-cols-7 {
      grid-template-columns: repeat(7, minmax(0, 1fr));
    }
    
    .grid-cols-1 {
      grid-template-columns: repeat(1, minmax(0, 1fr));
    }
    
    .md\\:grid-cols-2 {
      @media (min-width: 768px) {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
    }
    
    .lg\\:grid-cols-3 {
      @media (min-width: 1024px) {
        grid-template-columns: repeat(3, minmax(0, 1fr));
      }
    }
    
    .min-h-\\[120px\\] {
      min-height: 120px;
    }
    
    .min-w-\\[200px\\] {
      min-width: 200px;
    }
    
    .p-1 {
      padding: 0.25rem;
    }
    
    .p-2 {
      padding: 0.5rem;
    }
    
    .p-3 {
      padding: 0.75rem;
    }
    
    .p-4 {
      padding: 1rem;
    }
    
    .mb-2 {
      margin-bottom: 0.5rem;
    }
    
    .mb-4 {
      margin-bottom: 1rem;
    }
    
    .mt-2 {
      margin-top: 0.5rem;
    }
    
    .text-xs {
      font-size: 0.75rem;
      line-height: 1rem;
    }
    
    .text-sm {
      font-size: 0.875rem;
      line-height: 1.25rem;
    }
    
    .text-lg {
      font-size: 1.125rem;
      line-height: 1.75rem;
    }
    
    .text-xl {
      font-size: 1.25rem;
      line-height: 1.75rem;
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
    
    .text-center {
      text-align: center;
    }
    
    .text-gray-400 {
      color: #9ca3af;
    }
    
    .text-gray-600 {
      color: #4b5563;
    }
    
    .text-gray-700 {
      color: #374151;
    }
    
    .text-gray-900 {
      color: #111827;
    }
    
    .text-blue-600 {
      color: #2563eb;
    }
    
    .text-green-800 {
      color: #166534;
    }
    
    .text-red-800 {
      color: #991b1b;
    }
    
    .text-blue-800 {
      color: #1e40af;
    }
    
    .text-yellow-800 {
      color: #92400e;
    }
    
    .bg-gray-50 {
      background-color: #f9fafb;
    }
    
    .bg-gray-200 {
      background-color: #e5e7eb;
    }
    
    .bg-white {
      background-color: white;
    }
    
    .bg-green-100 {
      background-color: #dcfce7;
    }
    
    .bg-red-100 {
      background-color: #fee2e2;
    }
    
    .bg-blue-100 {
      background-color: #dbeafe;
    }
    
    .bg-yellow-100 {
      background-color: #fef3c7;
    }
    
    .bg-blue-500 {
      background-color: #3b82f6;
    }
    
    .border {
      border-width: 1px;
    }
    
    .border-r {
      border-right-width: 1px;
    }
    
    .border-b {
      border-bottom-width: 1px;
    }
    
    .border-gray-200 {
      border-color: #e5e7eb;
    }
    
    .border-gray-300 {
      border-color: #d1d5db;
    }
    
    .border-green-300 {
      border-color: #86efac;
    }
    
    .border-red-300 {
      border-color: #fca5a5;
    }
    
    .border-blue-300 {
      border-color: #93c5fd;
    }
    
    .border-yellow-300 {
      border-color: #fde047;
    }
    
    .border-blue-500 {
      border-color: #3b82f6;
    }
    
    .rounded {
      border-radius: 0.25rem;
    }
    
    .rounded-lg {
      border-radius: 0.5rem;
    }
    
    .rounded-full {
      border-radius: 9999px;
    }
    
    .w-2 {
      width: 0.5rem;
    }
    
    .w-4 {
      width: 1rem;
    }
    
    .h-2 {
      height: 0.5rem;
    }
    
    .h-4 {
      height: 1rem;
    }
    
    .truncate {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    
    .opacity-75 {
      opacity: 0.75;
    }
    
    .flex-wrap {
      flex-wrap: wrap;
    }
  `]
})
export class CalendarComponent implements OnInit, OnDestroy {
  drivers: Driver[] = [];
  routes: Route[] = [];
  currentMonth = new Date();
  calendarDays: CalendarDay[] = [];
  dayHeaders = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  
  private destroy$ = new Subject<void>();

  constructor(private dataService: DataService) {}

  ngOnInit(): void {
    combineLatest([
      this.dataService.getDrivers(),
      this.dataService.getRoutes()
    ]).pipe(takeUntil(this.destroy$))
    .subscribe(([drivers, routes]) => {
      this.drivers = drivers;
      this.routes = routes;
      this.generateCalendar();
    });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  previousMonth(): void {
    this.currentMonth = new Date(this.currentMonth.getFullYear(), this.currentMonth.getMonth() - 1, 1);
    this.generateCalendar();
  }

  nextMonth(): void {
    this.currentMonth = new Date(this.currentMonth.getFullYear(), this.currentMonth.getMonth() + 1, 1);
    this.generateCalendar();
  }

  private generateCalendar(): void {
    const year = this.currentMonth.getFullYear();
    const month = this.currentMonth.getMonth();
    
    // Get first day of month and calculate starting date for calendar
    const firstDay = new Date(year, month, 1);
    const startDate = new Date(firstDay);
    startDate.setDate(startDate.getDate() - firstDay.getDay());
    
    // Generate 42 days (6 weeks)
    const days: CalendarDay[] = [];
    const today = new Date();
    
    for (let i = 0; i < 42; i++) {
      const date = new Date(startDate);
      date.setDate(startDate.getDate() + i);
      
      const isCurrentMonth = date.getMonth() === month;
      const isToday = date.toDateString() === today.toDateString();
      
      // Get drivers and routes for this date
      const dayDrivers = this.getDriversForDate(date);
      const dayRoutes = this.getRoutesForDate(date);
      
      days.push({
        date,
        isCurrentMonth,
        isToday,
        drivers: dayDrivers,
        routes: dayRoutes
      });
    }
    
    this.calendarDays = days;
  }

  private getDriversForDate(date: Date): Driver[] {
    // For now, return all drivers since we don't have specific availability dates
    // In a real application, you would filter based on driver availability schedules
    return this.drivers;
  }

  private getRoutesForDate(date: Date): Route[] {
    const dateString = date.toISOString().split('T')[0];
    return this.routes.filter(route => 
      route.scheduledDate === dateString
    );
  }
}

