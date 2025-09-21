import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { DataService } from '../../services/data.service';
import { CreateRouteRequest, RoutePriority } from '../../models/route.model';

@Component({
  selector: 'app-route-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="max-w-2xl mx-auto">
      <div class="card">
        <div class="mb-6">
          <h2 class="text-2xl font-bold text-gray-900 mb-2">Add New Route</h2>
          <p class="text-gray-600">Fill in the route information below to add it to the system.</p>
        </div>

        <form [formGroup]="routeForm" (ngSubmit)="onSubmit()" class="space-y-6">
          <div class="form-group">
            <label for="name" class="form-label">Route Name *</label>
            <input
              type="text"
              id="name"
              formControlName="name"
              class="form-input"
              placeholder="Enter route name"
              [class.border-red-500]="routeForm.get('name')?.invalid && routeForm.get('name')?.touched">
            <div *ngIf="routeForm.get('name')?.invalid && routeForm.get('name')?.touched" class="text-red-500 text-sm mt-1">
              Route name is required
            </div>
          </div>

          <div class="form-group">
            <label for="description" class="form-label">Description</label>
            <textarea
              id="description"
              formControlName="description"
              class="form-input"
              rows="3"
              placeholder="Enter route description (optional)">
            </textarea>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div class="form-group">
              <label for="startLocation" class="form-label">Start Location *</label>
              <input
                type="text"
                id="startLocation"
                formControlName="startLocation"
                class="form-input"
                placeholder="Enter start location"
                [class.border-red-500]="routeForm.get('startLocation')?.invalid && routeForm.get('startLocation')?.touched">
              <div *ngIf="routeForm.get('startLocation')?.invalid && routeForm.get('startLocation')?.touched" class="text-red-500 text-sm mt-1">
                Start location is required
              </div>
            </div>

            <div class="form-group">
              <label for="endLocation" class="form-label">End Location *</label>
              <input
                type="text"
                id="endLocation"
                formControlName="endLocation"
                class="form-input"
                placeholder="Enter end location"
                [class.border-red-500]="routeForm.get('endLocation')?.invalid && routeForm.get('endLocation')?.touched">
              <div *ngIf="routeForm.get('endLocation')?.invalid && routeForm.get('endLocation')?.touched" class="text-red-500 text-sm mt-1">
                End location is required
              </div>
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div class="form-group">
              <label for="distance" class="form-label">Distance (km) *</label>
              <input
                type="number"
                id="distance"
                formControlName="distance"
                class="form-input"
                placeholder="0.0"
                min="0"
                step="0.1"
                [class.border-red-500]="routeForm.get('distance')?.invalid && routeForm.get('distance')?.touched">
              <div *ngIf="routeForm.get('distance')?.invalid && routeForm.get('distance')?.touched" class="text-red-500 text-sm mt-1">
                <span *ngIf="routeForm.get('distance')?.errors?.['required']">Distance is required</span>
                <span *ngIf="routeForm.get('distance')?.errors?.['min']">Distance must be greater than 0</span>
              </div>
            </div>

            <div class="form-group">
              <label for="estimatedDuration" class="form-label">Estimated Duration (minutes) *</label>
              <input
                type="number"
                id="estimatedDuration"
                formControlName="estimatedDuration"
                class="form-input"
                placeholder="0"
                min="1"
                [class.border-red-500]="routeForm.get('estimatedDuration')?.invalid && routeForm.get('estimatedDuration')?.touched">
              <div *ngIf="routeForm.get('estimatedDuration')?.invalid && routeForm.get('estimatedDuration')?.touched" class="text-red-500 text-sm mt-1">
                <span *ngIf="routeForm.get('estimatedDuration')?.errors?.['required']">Duration is required</span>
                <span *ngIf="routeForm.get('estimatedDuration')?.errors?.['min']">Duration must be at least 1 minute</span>
              </div>
            </div>
          </div>

          <div class="form-group">
            <label for="priority" class="form-label">Priority *</label>
            <select
              id="priority"
              formControlName="priority"
              class="form-select"
              [class.border-red-500]="routeForm.get('priority')?.invalid && routeForm.get('priority')?.touched">
              <option value="">Select priority</option>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
              <option value="urgent">Urgent</option>
            </select>
            <div *ngIf="routeForm.get('priority')?.invalid && routeForm.get('priority')?.touched" class="text-red-500 text-sm mt-1">
              Priority is required
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div class="form-group">
              <label for="scheduledDate" class="form-label">Scheduled Date</label>
              <input
                type="date"
                id="scheduledDate"
                formControlName="scheduledDate"
                class="form-input">
            </div>

            <div class="form-group">
              <label for="scheduledTime" class="form-label">Scheduled Time</label>
              <input
                type="time"
                id="scheduledTime"
                formControlName="scheduledTime"
                class="form-input">
            </div>
          </div>

          <div class="flex gap-4 pt-4">
            <button
              type="submit"
              [disabled]="routeForm.invalid || isSubmitting"
              class="btn btn-primary flex-1">
              <span *ngIf="!isSubmitting">Add Route</span>
              <span *ngIf="isSubmitting">Adding...</span>
            </button>
            <button
              type="button"
              (click)="onCancel()"
              class="btn btn-secondary">
              Cancel
            </button>
          </div>
        </form>

        <div *ngIf="successMessage" class="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg">
          <div class="flex items-center">
            <svg class="w-5 h-5 text-green-400 mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path>
            </svg>
            <span class="text-green-800">{{ successMessage }}</span>
          </div>
        </div>

        <div *ngIf="errorMessage" class="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg">
          <div class="flex items-center">
            <svg class="w-5 h-5 text-red-400 mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd"></path>
            </svg>
            <span class="text-red-800">{{ errorMessage }}</span>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .max-w-2xl {
      max-width: 42rem;
    }
    
    .mx-auto {
      margin-left: auto;
      margin-right: auto;
    }
    
    .space-y-6 > * + * {
      margin-top: 1.5rem;
    }
    
    .grid {
      display: grid;
    }
    
    .grid-cols-1 {
      grid-template-columns: repeat(1, minmax(0, 1fr));
    }
    
    .md\\:grid-cols-2 {
      @media (min-width: 768px) {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
    }
    
    .gap-4 {
      gap: 1rem;
    }
    
    .pt-4 {
      padding-top: 1rem;
    }
    
    .flex-1 {
      flex: 1 1 0%;
    }
    
    .mt-4 {
      margin-top: 1rem;
    }
    
    .p-4 {
      padding: 1rem;
    }
    
    .bg-green-50 {
      background-color: #f0fdf4;
    }
    
    .bg-red-50 {
      background-color: #fef2f2;
    }
    
    .border-green-200 {
      border-color: #bbf7d0;
    }
    
    .border-red-200 {
      border-color: #fecaca;
    }
    
    .rounded-lg {
      border-radius: 0.5rem;
    }
    
    .w-5 {
      width: 1.25rem;
    }
    
    .h-5 {
      height: 1.25rem;
    }
    
    .text-green-400 {
      color: #4ade80;
    }
    
    .text-red-400 {
      color: #f87171;
    }
    
    .text-green-800 {
      color: #166534;
    }
    
    .text-red-800 {
      color: #991b1b;
    }
    
    .mr-2 {
      margin-right: 0.5rem;
    }
    
    .border-red-500 {
      border-color: #ef4444;
    }
    
    .text-red-500 {
      color: #ef4444;
    }
    
    .text-sm {
      font-size: 0.875rem;
      line-height: 1.25rem;
    }
    
    .mt-1 {
      margin-top: 0.25rem;
    }
    
    textarea {
      resize: vertical;
      min-height: 80px;
    }
  `]
})
export class RouteFormComponent implements OnInit {
  routeForm: FormGroup;
  isSubmitting = false;
  successMessage = '';
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private dataService: DataService,
    private router: Router
  ) {
    this.routeForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      description: [''],
      startLocation: ['', [Validators.required, Validators.minLength(2)]],
      endLocation: ['', [Validators.required, Validators.minLength(2)]],
      distance: ['', [Validators.required, Validators.min(0.1)]],
      estimatedDuration: ['', [Validators.required, Validators.min(1)]],
      priority: ['', [Validators.required]],
      scheduledDate: [''],
      scheduledTime: ['']
    });
  }

  ngOnInit(): void {
    // Clear any existing messages
    this.successMessage = '';
    this.errorMessage = '';
  }

  onSubmit(): void {
    if (this.routeForm.valid) {
      this.isSubmitting = true;
      this.successMessage = '';
      this.errorMessage = '';

      const routeData: CreateRouteRequest = {
        name: this.routeForm.value.name,
        description: this.routeForm.value.description || '',
        startLocation: this.routeForm.value.startLocation,
        endLocation: this.routeForm.value.endLocation,
        distance: parseFloat(this.routeForm.value.distance),
        estimatedDuration: parseInt(this.routeForm.value.estimatedDuration),
        priority: this.routeForm.value.priority as RoutePriority,
        scheduledDate: this.routeForm.value.scheduledDate || undefined,
        scheduledTime: this.routeForm.value.scheduledTime || undefined
      };

      try {
        this.dataService.addRoute(routeData);
        this.successMessage = 'Route added successfully!';
        this.routeForm.reset();
        
        // Redirect to dashboard after a short delay
        setTimeout(() => {
          this.router.navigate(['/dashboard']);
        }, 2000);
      } catch (error) {
        this.errorMessage = 'Failed to add route. Please try again.';
        console.error('Error adding route:', error);
      } finally {
        this.isSubmitting = false;
      }
    } else {
      // Mark all fields as touched to show validation errors
      Object.keys(this.routeForm.controls).forEach(key => {
        this.routeForm.get(key)?.markAsTouched();
      });
    }
  }

  onCancel(): void {
    this.router.navigate(['/dashboard']);
  }
}

