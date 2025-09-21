export interface Driver {
  id: string;
  name: string;
  email: string;
  phone: string;
  licenseNumber: string;
  isAvailable: boolean;
  assignedRoutes: string[]; // Array of route IDs
  availability: DriverAvailability[];
}

export interface DriverAvailability {
  date: string; // ISO date string
  startTime: string; // HH:mm format
  endTime: string; // HH:mm format
  isAvailable: boolean;
}

export interface CreateDriverRequest {
  name: string;
  email: string;
  phone: string;
  licenseNumber: string;
}

export interface UpdateDriverRequest {
  id: string;
  name?: string;
  email?: string;
  phone?: string;
  licenseNumber?: string;
  isAvailable?: boolean;
}

