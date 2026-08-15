export interface ProductSeller {
  id: number;
  name: string;
  slug: string;
  city: string;
  verified: boolean;
  rating: number;
  successfulDeals: number;
  responseTime: string;
}

export interface ProductSpecification {
  title: string;
  value: string;
}

export interface Product {
  id: number;

  title: string;
  slug: string;

  category: string;
  subCategory?: string;

  shortDescription: string;
  description: string;

  city: string;

  price: number | null;
  priceType:
    | "fixed"
    | "daily"
    | "negotiable"
    | "request";

  unit: string;

  stock: number;
  minimumOrder: number;

  brand?: string;
  sku?: string;

  shippingAvailable: boolean;

  verified: boolean;

  createdAt: string;

  seller: ProductSeller;

  specifications: ProductSpecification[];

  tags: string[];
}