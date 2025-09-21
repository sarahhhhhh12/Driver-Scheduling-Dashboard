import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Driver, CreateDriverRequest, UpdateDriverRequest } from '../models/driver.model';
import { Route, CreateRouteRequest, UpdateRouteRequest, RouteStatus, RoutePriority } from '../models/route.model';

@Injectable({
  providedIn: 'root'
})
export class DataService {
  private driversSubject = new BehaviorSubject<Driver[]>(this.getInitialDrivers());
  private routesSubject = new BehaviorSubject<Route[]>(this.getInitialRoutes());

  public drivers$ = this.driversSubject.asObservable();
  public routes$ = this.routesSubject.asObservable();

  constructor() {
    // Load data from localStorage if available
    this.loadFromLocalStorage();
  }

  // Driver methods
  getDrivers(): Observable<Driver[]> {
    return this.drivers$;
  }

  getDriverById(id: string): Driver | undefined {
    return this.driversSubject.value.find(driver => driver.id === id);
  }

  addDriver(driverData: CreateDriverRequest): Driver {
    const newDriver: Driver = {
      id: this.generateId(),
      ...driverData,
      isAvailable: true,
      assignedRoutes: [],
      availability: []
    };
    
    const currentDrivers = this.driversSubject.value;
    const updatedDrivers = [...currentDrivers, newDriver];
    this.driversSubject.next(updatedDrivers);
    this.saveToLocalStorage();
    
    return newDriver;
  }

  updateDriver(updateData: UpdateDriverRequest): Driver | null {
    const currentDrivers = this.driversSubject.value;
    const driverIndex = currentDrivers.findIndex(driver => driver.id === updateData.id);
    
    if (driverIndex === -1) return null;
    
    const updatedDriver = { ...currentDrivers[driverIndex], ...updateData };
    const updatedDrivers = [...currentDrivers];
    updatedDrivers[driverIndex] = updatedDriver;
    
    this.driversSubject.next(updatedDrivers);
    this.saveToLocalStorage();
    
    return updatedDriver;
  }

  deleteDriver(id: string): boolean {
    const currentDrivers = this.driversSubject.value;
    const driver = currentDrivers.find(d => d.id === id);
    
    if (!driver) return false;
    
    // Unassign all routes from this driver
    const currentRoutes = this.routesSubject.value;
    const updatedRoutes = currentRoutes.map(route => {
      if (route.assignedDriverId === id) {
        return {
          ...route,
          assignedDriverId: undefined,
          assignedDriverName: undefined,
          status: RouteStatus.UNASSIGNED
        };
      }
      return route;
    });
    
    const updatedDrivers = currentDrivers.filter(driver => driver.id !== id);
    
    this.driversSubject.next(updatedDrivers);
    this.routesSubject.next(updatedRoutes);
    this.saveToLocalStorage();
    
    return true;
  }

  // Route methods
  getRoutes(): Observable<Route[]> {
    return this.routes$;
  }

  getRouteById(id: string): Route | undefined {
    return this.routesSubject.value.find(route => route.id === id);
  }

  addRoute(routeData: CreateRouteRequest): Route {
    const newRoute: Route = {
      id: this.generateId(),
      ...routeData,
      status: RouteStatus.UNASSIGNED
    };
    
    const currentRoutes = this.routesSubject.value;
    const updatedRoutes = [...currentRoutes, newRoute];
    this.routesSubject.next(updatedRoutes);
    this.saveToLocalStorage();
    
    return newRoute;
  }

  updateRoute(updateData: UpdateRouteRequest): Route | null {
    const currentRoutes = this.routesSubject.value;
    const routeIndex = currentRoutes.findIndex(route => route.id === updateData.id);
    
    if (routeIndex === -1) return null;
    
    const updatedRoute = { ...currentRoutes[routeIndex], ...updateData };
    const updatedRoutes = [...currentRoutes];
    updatedRoutes[routeIndex] = updatedRoute;
    
    this.routesSubject.next(updatedRoutes);
    this.saveToLocalStorage();
    
    return updatedRoute;
  }

  deleteRoute(id: string): boolean {
    const currentRoutes = this.routesSubject.value;
    const route = currentRoutes.find(r => r.id === id);
    
    if (!route) return false;
    
    // Remove route from driver's assigned routes
    if (route.assignedDriverId) {
      const currentDrivers = this.driversSubject.value;
      const updatedDrivers = currentDrivers.map(driver => {
        if (driver.id === route.assignedDriverId) {
          return {
            ...driver,
            assignedRoutes: driver.assignedRoutes.filter(routeId => routeId !== id)
          };
        }
        return driver;
      });
      this.driversSubject.next(updatedDrivers);
    }
    
    const updatedRoutes = currentRoutes.filter(route => route.id !== id);
    this.routesSubject.next(updatedRoutes);
    this.saveToLocalStorage();
    
    return true;
  }

  // Assignment methods
  assignDriverToRoute(routeId: string, driverId: string): boolean {
    const route = this.getRouteById(routeId);
    const driver = this.getDriverById(driverId);
    
    if (!route || !driver || !driver.isAvailable) {
      return false;
    }
    
    // Unassign from previous driver if any
    if (route.assignedDriverId) {
      this.unassignDriverFromRoute(routeId);
    }
    
    // Update route
    const updatedRoute = {
      ...route,
      assignedDriverId: driverId,
      assignedDriverName: driver.name,
      status: RouteStatus.ASSIGNED
    };
    
    // Update driver
    const updatedDriver = {
      ...driver,
      assignedRoutes: [...driver.assignedRoutes, routeId]
    };
    
    // Update both collections
    const currentRoutes = this.routesSubject.value;
    const currentDrivers = this.driversSubject.value;
    
    const updatedRoutes = currentRoutes.map(r => r.id === routeId ? updatedRoute : r);
    const updatedDrivers = currentDrivers.map(d => d.id === driverId ? updatedDriver : d);
    
    this.routesSubject.next(updatedRoutes);
    this.driversSubject.next(updatedDrivers);
    this.saveToLocalStorage();
    
    return true;
  }

  unassignDriverFromRoute(routeId: string): boolean {
    const route = this.getRouteById(routeId);
    
    if (!route || !route.assignedDriverId) {
      return false;
    }
    
    const driver = this.getDriverById(route.assignedDriverId);
    
    // Update route
    const updatedRoute = {
      ...route,
      assignedDriverId: undefined,
      assignedDriverName: undefined,
      status: RouteStatus.UNASSIGNED
    };
    
    // Update driver
    if (driver) {
      const updatedDriver = {
        ...driver,
        assignedRoutes: driver.assignedRoutes.filter(id => id !== routeId)
      };
      
      const currentDrivers = this.driversSubject.value;
      const updatedDrivers = currentDrivers.map(d => d.id === driver.id ? updatedDriver : d);
      this.driversSubject.next(updatedDrivers);
    }
    
    // Update routes
    const currentRoutes = this.routesSubject.value;
    const updatedRoutes = currentRoutes.map(r => r.id === routeId ? updatedRoute : r);
    this.routesSubject.next(updatedRoutes);
    this.saveToLocalStorage();
    
    return true;
  }

  // Private helper methods
  private generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }

  private getInitialDrivers(): Driver[] {
    return [
      {
        id: '1',
        name: 'John Smith',
        email: 'john.smith@example.com',
        phone: '+1-555-0101',
        licenseNumber: 'DL123456',
        isAvailable: true,
        assignedRoutes: ['1', '3'],
        availability: []
      },
      {
        id: '2',
        name: 'Sarah Johnson',
        email: 'sarah.johnson@example.com',
        phone: '+1-555-0102',
        licenseNumber: 'DL123457',
        isAvailable: true,
        assignedRoutes: ['2'],
        availability: []
      },
      {
        id: '3',
        name: 'Mike Wilson',
        email: 'mike.wilson@example.com',
        phone: '+1-555-0103',
        licenseNumber: 'DL123458',
        isAvailable: false,
        assignedRoutes: [],
        availability: []
      },
      {
        id: '4',
        name: 'Emily Davis',
        email: 'emily.davis@example.com',
        phone: '+1-555-0104',
        licenseNumber: 'DL123459',
        isAvailable: true,
        assignedRoutes: [],
        availability: []
      }
    ];
  }

  private getInitialRoutes(): Route[] {
    return [
      {
        id: '1',
        name: 'Downtown Express',
        description: 'Express delivery to downtown business district',
        startLocation: 'Warehouse A',
        endLocation: 'Downtown Plaza',
        distance: 15.5,
        estimatedDuration: 45,
        assignedDriverId: '1',
        assignedDriverName: 'John Smith',
        status: RouteStatus.ASSIGNED,
        scheduledDate: '2024-01-15',
        scheduledTime: '09:00',
        priority: RoutePriority.HIGH
      },
      {
        id: '2',
        name: 'Suburban Route',
        description: 'Regular delivery to suburban areas',
        startLocation: 'Warehouse B',
        endLocation: 'Suburban Mall',
        distance: 25.0,
        estimatedDuration: 60,
        assignedDriverId: '2',
        assignedDriverName: 'Sarah Johnson',
        status: RouteStatus.ASSIGNED,
        scheduledDate: '2024-01-15',
        scheduledTime: '10:30',
        priority: RoutePriority.MEDIUM
      },
      {
        id: '3',
        name: 'Airport Shuttle',
        description: 'Urgent delivery to airport cargo terminal',
        startLocation: 'Warehouse A',
        endLocation: 'Airport Terminal 2',
        distance: 35.2,
        estimatedDuration: 75,
        assignedDriverId: '1',
        assignedDriverName: 'John Smith',
        status: RouteStatus.ASSIGNED,
        scheduledDate: '2024-01-15',
        scheduledTime: '14:00',
        priority: RoutePriority.URGENT
      },
      {
        id: '4',
        name: 'Industrial Zone',
        description: 'Heavy cargo delivery to industrial area',
        startLocation: 'Warehouse C',
        endLocation: 'Industrial Park',
        distance: 40.8,
        estimatedDuration: 90,
        status: RouteStatus.UNASSIGNED,
        scheduledDate: '2024-01-16',
        scheduledTime: '08:00',
        priority: RoutePriority.MEDIUM
      },
      {
        id: '5',
        name: 'City Center',
        description: 'Multiple stops in city center',
        startLocation: 'Warehouse A',
        endLocation: 'City Hall',
        distance: 12.3,
        estimatedDuration: 35,
        status: RouteStatus.UNASSIGNED,
        scheduledDate: '2024-01-16',
        scheduledTime: '11:00',
        priority: RoutePriority.LOW
      }
    ];
  }

  private saveToLocalStorage(): void {
    localStorage.setItem('drivers', JSON.stringify(this.driversSubject.value));
    localStorage.setItem('routes', JSON.stringify(this.routesSubject.value));
  }

  private loadFromLocalStorage(): void {
    const savedDrivers = localStorage.getItem('drivers');
    const savedRoutes = localStorage.getItem('routes');
    
    if (savedDrivers) {
      try {
        const drivers = JSON.parse(savedDrivers);
        this.driversSubject.next(drivers);
      } catch (error) {
        console.error('Error loading drivers from localStorage:', error);
      }
    }
    
    if (savedRoutes) {
      try {
        const routes = JSON.parse(savedRoutes);
        this.routesSubject.next(routes);
      } catch (error) {
        console.error('Error loading routes from localStorage:', error);
      }
    }
  }
}

