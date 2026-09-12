export type FuelType = "Petrol" | "Diesel" | "CNG" | "Electric" | "Hybrid" | "LPG";
export type Transmission = "Manual" | "Automatic";
export type BodyType =
  | "Hatchback"
  | "Sedan"
  | "SUV"
  | "MUV"
  | "Coupe"
  | "Convertible"
  | "Pickup";

export interface SellerInfo {
  _id: string;
  name: string;
  city?: string;
  phone?: string;
  email?: string;
}

export interface Car {
  _id: string;
  seller: SellerInfo | string;
  brand: string;
  model: string;
  variant?: string;
  year: number;
  price: number;
  kmDriven: number;
  fuelType: FuelType;
  transmission: Transmission;
  ownerNumber: number;
  bodyType: BodyType;
  city: string;
  color?: string;
  registrationYear?: number;
  insuranceValid: boolean;
  description?: string;
  images: string[];
  featured: boolean;
  status: "active" | "sold" | "pending";
  views: number;
  createdAt: string;
}

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  phone?: string;
  city?: string;
  role: "buyer" | "seller" | "admin";
}

export interface CarListResponse {
  cars: Car[];
  total: number;
  page: number;
  pages: number;
}
