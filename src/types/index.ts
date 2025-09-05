
export type UserRole = 'user' | 'admin' | 'superadmin';

export interface User {
  id: string;
  username: string;
  email: string;
  role: UserRole;
  balance: number;
  isVerified: boolean;
  createdAt: Date;
}

export type VehicleStatus = 'active' | 'upcoming' | 'ended' | 'sold' | 'not_sold';

export interface Vehicle {
  id: string;
  title: string;
  brand: string;
  model: string;
  year: number;
  mileage: number;
  condition: number; // 1-10 scale
  initialPrice: number;
  reservePrice: number;
  currentBid: number | null;
  bidCount: number;
  description: string;
  specifications: {
    engine: string;
    transmission: string;
    drivetrain: string;
    exteriorColor: string;
    interiorColor: string;
    fuelType: string;
  };
  images: string[];
  mainImage: string;
  status: VehicleStatus;
  startDate: Date;
  endDate: Date;
  sellerId: string;
  highestBidderId: string | null;
  createdAt: Date;
  updatedAt: Date;
  featured?: boolean;
  bids?: {
    id: string;
    userId: string;
    amount: number;
    createdAt: Date;
  }[];
}

export interface Bid {
  id: string;
  vehicleId: string;
  userId: string;
  amount: number;
  createdAt: Date;
}
