export interface Product {
  id: string;
  slug: string;
  name: string;
  label: string;
  description: string;
  price: number;
  compareAtPrice?: number;
  category: string;
  categories: string[];
  material: string;
  color: string;
  image: string;
  imageAlt: string;
  featured: boolean;
  stock: number;
}

export interface CartLine extends Product {
  quantity: number;
  lineTotal: number;
}

export interface Cart {
  id: string;
  items: CartLine[];
  itemCount: number;
  subtotal: number;
  shipping: number;
  total: number;
}

export interface CustomerDetails {
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  postalCode: string;
}

export type PaymentMethod = "bank_transfer" | "card" | "cash_on_delivery";

export interface Order {
  id: string;
  orderNumber: string;
  status: "pending_payment";
  createdAt: string;
  customer: CustomerDetails;
  paymentMethod: PaymentMethod;
  items: CartLine[];
  itemCount: number;
  subtotal: number;
  shipping: number;
  total: number;
}
