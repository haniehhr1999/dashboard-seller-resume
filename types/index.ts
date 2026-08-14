export type StatusTone =
  | "blue"
  | "green"
  | "orange"
  | "red"
  | "purple"
  | "gray";

export interface Product {
  id: number;
  name: string;
  category: string;
  sku: string;
  unit: string;
  stock: number;
  minOrder: number;
  price: string;
  status: "فعال" | "کم‌موجود" | "ناموجود";
}

export interface Listing {
  id: number;
  title: string;
  product: string;
  quantity: string;
  minOrder: string;
  pricing: string;
  city: string;
  views: number;
  inquiries: number;
  status: string;
}

export interface PurchaseRequest {
  id: number;
  company: string;
  product: string;
  quantity: string;
  city: string;
  budget: string;
  match: number;
  deadline: string;
  status: string;
}

export interface Offer {
  id: string;
  buyer: string;
  product: string;
  quantity: string;
  unitPrice: string;
  shipping: string;
  payment: string;
  validity: string;
  status: string;
}

export interface Deal {
  id: string;
  buyer: string;
  product: string;
  amount: string;
  quantity: string;
  stage:
    | "جدید"
    | "در حال مذاکره"
    | "در انتظار پرداخت"
    | "آماده‌سازی"
    | "ارسال شده"
    | "تکمیل شده";
}

export interface Customer {
  id: number;
  company: string;
  city: string;
  person: string;
  lastPurchase: string;
  total: string;
  average: string;
  orders: number;
  status: string;
}

export interface Conversation {
  id: number;
  company: string;
  message: string;
  time: string;
  unread?: number;
}