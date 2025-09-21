export interface Route {
  id: string;
  name: string;
  description: string;
  startLocation: string;
  endLocation: string;
  distance: number; // in kilometers
  estimatedDuration: number; // in minutes
  assignedDriverId?: string;
  assignedDriverName?: string;
  status: RouteStatus;
  scheduledDate?: string; // ISO date string
  scheduledTime?: string; // HH:mm format
  priority: RoutePriority;
}

export enum RouteStatus {
  UNASSIGNED = 'unassigned',
  ASSIGNED = 'assigned',
  IN_PROGRESS = 'in_progress',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled'
}

export enum RoutePriority {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high',
  URGENT = 'urgent'
}

export interface CreateRouteRequest {
  name: string;
  description: string;
  startLocation: string;
  endLocation: string;
  distance: number;
  estimatedDuration: number;
  priority: RoutePriority;
  scheduledDate?: string;
  scheduledTime?: string;
}

export interface UpdateRouteRequest {
  id: string;
  name?: string;
  description?: string;
  startLocation?: string;
  endLocation?: string;
  distance?: number;
  estimatedDuration?: number;
  priority?: RoutePriority;
  scheduledDate?: string;
  scheduledTime?: string;
  assignedDriverId?: string;
  status?: RouteStatus;
}

