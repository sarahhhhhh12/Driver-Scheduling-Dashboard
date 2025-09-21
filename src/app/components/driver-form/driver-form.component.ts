import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { DataService } from '../../services/data.service';
import { CreateDriverRequest } from '../../models/driver.model';

@Component({
  selector: 'app-driver-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="max-w-2xl mx-auto">
      <div class="card">
        <div class="mb-6">
          <h2 class="text-2xl font-bold text-gray-900 mb-2">Add New Driver</h2>
          <p class="text-gray-600">Fill in the driver information below to add them to the system.</p>
        </div>

        <form [formGroup]="driverForm" (ngSubmit)="onSubmit()" class="space-y-6">
          <div class="form-group">
            <label for="name" class="form-label">Full Name *</label>
            <input
              type="text"
              id="name"
              formControlName="name"
              class="form-input"
              placeholder="Enter driver's full name"
              [class.border-red-500]="driverForm.get('name')?.invalid && driverForm.get('name')?.touched">
            <div *ngIf="driverForm.get('name')?.invalid && driverForm.get('name')?.touched" class="text-red-500 text-sm mt-1">
              Name is required
            </div>
          </div>

          <div class="form-group">
            <label for="email" class="form-label">Email Address *</label>
            <input
              type="email"
              id="email"
              formControlName="email"
              class="form-input"
              placeholder="Enter driver's email address"
              [class.border-red-500]="driverForm.get('email')?.invalid && driverForm.get('email')?.touched">
            <div *ngIf="driverForm.get('email')?.invalid && driverForm.get('email')?.touched" class="text-red-500 text-sm mt-1">
              <span *ngIf="driverForm.get('email')?.errors?.['required']">Email is required</span>
              <span *ngIf="driverForm.get('email')?.errors?.['email']">Please enter a valid email address</span>
            </div>
          </div>

          <div class="form-group">
            <label for="phone" class="form-label">Phone Number *</label>
            <input
              type="tel"
              id="phone"
              formControlName="phone"
              class="form-input"
              placeholder="Enter driver's phone number"
              [class.border-red-500]="driverForm.get('phone')?.invalid && driverForm.get('phone')?.touched">
            <div *ngIf="driverForm.get('phone')?.invalid && driverForm.get('phone')?.touched" class="text-red-500 text-sm mt-1">
              Phone number is required
            </div>
          </div>

          <div class="form-group">
            <label for="licenseNumber" class="form-label">Driver's License Number *</label>
            <input
              type="text"
              id="licenseNumber"
              formControlName="licenseNumber"
              class="form-input"
              placeholder="Enter driver's license number"
              [class.border-red-500]="driverForm.get('licenseNumber')?.invalid && driverForm.get('licenseNumber')?.touched">
            <div *ngIf="driverForm.get('licenseNumber')?.invalid && driverForm.get('licenseNumber')?.touched" class="text-red-500 text-sm mt-1">
              License number is required
            </div>
          </div>

          <div class="flex gap-4 pt-4">
            <button
              type="submit"
              [disabled]="driverForm.invalid || isSubmitting"
              class="btn btn-primary flex-1">
              <span *ngIf="!isSubmitting">Add Driver</span>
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
  `]
})
export class DriverFormComponent implements OnInit {
  driverForm: FormGroup;
  isSubmitting = false;
  successMessage = '';
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private dataService: DataService,
    private router: Router
  ) {
    this.driverForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern(/^[\+]?[1-9][\d]{0,15}$/)]],
      licenseNumber: ['', [Validators.required, Validators.minLength(5)]]
    });
  }

  ngOnInit(): void {
    // Clear any existing messages
    this.successMessage = '';
    this.errorMessage = '';
  }

  onSubmit(): void {
    if (this.driverForm.valid) {
      this.isSubmitting = true;
      this.successMessage = '';
      this.errorMessage = '';

      const driverData: CreateDriverRequest = {
        name: this.driverForm.value.name,
        email: this.driverForm.value.email,
        phone: this.driverForm.value.phone,
        licenseNumber: this.driverForm.value.licenseNumber
      };

      try {
        this.dataService.addDriver(driverData);
        this.successMessage = 'Driver added successfully!';
        this.driverForm.reset();
        
        // Redirect to dashboard after a short delay
        setTimeout(() => {
          this.router.navigate(['/dashboard']);
        }, 2000);
      } catch (error) {
        this.errorMessage = 'Failed to add driver. Please try again.';
        console.error('Error adding driver:', error);
      } finally {
        this.isSubmitting = false;
      }
    } else {
      // Mark all fields as touched to show validation errors
      Object.keys(this.driverForm.controls).forEach(key => {
        this.driverForm.get(key)?.markAsTouched();
      });
    }
  }

  onCancel(): void {
    this.router.navigate(['/dashboard']);
  }
}

