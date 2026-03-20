export type OrderStatus = 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';

export interface Product {
  id: string;
  name: string;
  price: number;
  cost: number;
  margin: number;
  image: string;
  category: string;
  inventory: number;
  status: 'active' | 'draft' | 'archived';
}

export interface Order {
  id: string;
  customer: string;
  date: string;
  total: number;
  status: OrderStatus;
  items: number;
}

export interface KpiData {
  label: string;
  value: string;
  change: number;
  trend: 'up' | 'down';
}
