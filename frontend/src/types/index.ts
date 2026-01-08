export interface User {
  id: number;
  email: string;
  fullName: string;
  role: 'admin' | 'customer';
}

export interface Brand {
  id: number;
  name: string;
  description?: string;
  country?: string;
  logoUrl?: string;
  perfumes?: Perfume[];
  createdAt: Date;
}

export interface Perfume {
  id: number;
  name: string;
  description?: string;
  price: number;
  size: string;
  stock: number;
  imageUrl?: string;
  category?: string;
  brand: Brand;
  createdAt: Date;
}

export interface OrderItem {
  id: number;
  perfume: Perfume;
  quantity: number;
  price: number;
}

export interface Order {
  id: number;
  user: User;
  items: OrderItem[];
  totalPrice: number;
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled';
  shippingAddress?: string;
  notes?: string;
  createdAt: Date;
}