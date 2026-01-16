
export enum UserRole {
  ADMIN = 'ADMIN',
  USER = 'USER'
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  salesCount: number;
  rating: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface SaleRecord {
  date: string;
  amount: number;
}
