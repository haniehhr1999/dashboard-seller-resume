export interface StoreProduct {
  id: number;
  name: string;
  category: string;
  price: string;
  unit: string;
  minOrder: string;
  image?: string;
}

export interface StoreProfile {
  id: number;

  slug: string;

  name: string;

  type: string;

  description: string;

  logo?: string;

  cover?: string;

  verified: boolean;

  rating: number;

  reviewsCount: number;

  yearsActive: number;

  successfulDeals: number;

  responseTime: string;

  phone: string;

  email: string;

  website?: string;

  address: string;

  categories: string[];

  shippingRegions: string[];

  products: StoreProduct[];
}