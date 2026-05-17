export interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  rating: number;
  reviewCount: number;
  image: string;
  category: string;
  colors: string[];
  sizes: string[];
  description?: string;
  badge?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor: string;
  selectedSize: string;
}

export interface Review {
  id: number;
  author: string;
  rating: number;
  comment: string;
  date: string;
  verified: boolean;
}

export interface FilterState {
  category: string[];
  priceRange: [number, number];
  colors: string[];
  sizes: string[];
  dressStyle: string[];
  sortBy: string;
}
