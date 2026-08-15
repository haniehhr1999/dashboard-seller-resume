export type BusinessRole =
  | "buyer"
  | "seller"
  | "both";

export type BusinessStatus =
  | "active"
  | "pending"
  | "blocked";

export interface Business {
  id: number;

  name: string;

  slug: string;

  role: BusinessRole;

  managerName: string;

  mobile: string;

  province: string;

  city: string;

  category: string;

  verified: boolean;

  rating: number;

  successfulDeals: number;

  totalPurchases: number;

  totalSales: number;

  joinedAt: string;

  status: BusinessStatus;
}