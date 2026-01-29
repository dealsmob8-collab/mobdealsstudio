
export type Condition = "NEW" | "REFURB" | "EX-UK";

export interface User {
  name: string;
  email: string;
  isLoggedIn: boolean;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  sku: string;
  category: string;
  subcategory: string;
  brand: string;
  condition: Condition;
  warranty_months: number;
  original_price_kes: number;
  sale_price_kes: number;
  stock: number;
  badges: string[];
  rating_avg: number;
  rating_count: number;
  images: string[];
  short_html: string;
  long_html: string;
  specs: Record<string, string>;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Order {
  id: string;
  date: string;
  total: number;
  status: 'DELIVERED' | 'PROCESSING' | 'SHIPPED' | 'CANCELLED';
  items: { name: string; quantity: number }[];
}

export interface Category {
  id: string;
  name: string;
  image: string;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  content: string;
  rating: number;
}
