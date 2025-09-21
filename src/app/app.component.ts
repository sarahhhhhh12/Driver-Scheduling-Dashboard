import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, CommonModule],
  template: `
    <div class="min-h-screen bg-gray-50">
      <!-- Navigation Header -->
      <nav class="bg-white shadow-sm border-b border-gray-200">
        <div class="container mx-auto px-4">
          <div class="flex justify-between items-center h-16">
            <div class="flex items-center">
              <h1 class="text-xl font-bold text-gray-900">Driver Scheduling Dashboard</h1>
            </div>
            <div class="flex space-x-8">
              <a 
                routerLink="/dashboard" 
                routerLinkActive="text-blue-600 border-b-2 border-blue-600" 
                class="text-gray-600 hover:text-gray-900 px-3 py-2 text-sm font-medium transition-colors">
                Dashboard
              </a>
              <a 
                routerLink="/drivers" 
                routerLinkActive="text-blue-600 border-b-2 border-blue-600" 
                class="text-gray-600 hover:text-gray-900 px-3 py-2 text-sm font-medium transition-colors">
                Add Driver
              </a>
              <a 
                routerLink="/routes" 
                routerLinkActive="text-blue-600 border-b-2 border-blue-600" 
                class="text-gray-600 hover:text-gray-900 px-3 py-2 text-sm font-medium transition-colors">
                Add Route
              </a>
              <a 
                routerLink="/calendar" 
                routerLinkActive="text-blue-600 border-b-2 border-blue-600" 
                class="text-gray-600 hover:text-gray-900 px-3 py-2 text-sm font-medium transition-colors">
                Calendar
              </a>
            </div>
          </div>
        </div>
      </nav>

      <!-- Main Content -->
      <main class="container mx-auto px-4 py-8">
        <router-outlet></router-outlet>
      </main>
    </div>
  `,
  styles: [`
    .min-h-screen {
      min-height: 100vh;
    }
    
    .bg-gray-50 {
      background-color: #f9fafb;
    }
    
    .bg-white {
      background-color: white;
    }
    
    .shadow-sm {
      box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
    }
    
    .border-b {
      border-bottom-width: 1px;
    }
    
    .border-gray-200 {
      border-color: #e5e7eb;
    }
    
    .container {
      max-width: 1200px;
    }
    
    .mx-auto {
      margin-left: auto;
      margin-right: auto;
    }
    
    .px-4 {
      padding-left: 1rem;
      padding-right: 1rem;
    }
    
    .py-8 {
      padding-top: 2rem;
      padding-bottom: 2rem;
    }
    
    .flex {
      display: flex;
    }
    
    .justify-between {
      justify-content: space-between;
    }
    
    .items-center {
      align-items: center;
    }
    
    .space-x-8 > * + * {
      margin-left: 2rem;
    }
    
    .h-16 {
      height: 4rem;
    }
    
    .text-xl {
      font-size: 1.25rem;
      line-height: 1.75rem;
    }
    
    .text-sm {
      font-size: 0.875rem;
      line-height: 1.25rem;
    }
    
    .font-bold {
      font-weight: 700;
    }
    
    .font-medium {
      font-weight: 500;
    }
    
    .text-gray-900 {
      color: #111827;
    }
    
    .text-gray-600 {
      color: #4b5563;
    }
    
    .text-blue-600 {
      color: #2563eb;
    }
    
    .border-b-2 {
      border-bottom-width: 2px;
    }
    
    .border-blue-600 {
      border-color: #2563eb;
    }
    
    .hover\\:text-gray-900:hover {
      color: #111827;
    }
    
    .px-3 {
      padding-left: 0.75rem;
      padding-right: 0.75rem;
    }
    
    .py-2 {
      padding-top: 0.5rem;
      padding-bottom: 0.5rem;
    }
    
    .transition-colors {
      transition-property: color, background-color, border-color, text-decoration-color, fill, stroke;
      transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
      transition-duration: 150ms;
    }
  `]
})
export class AppComponent {
  title = 'Driver Scheduling Dashboard';
}

