import type { PaginatedResponse } from '@/types/api.types';

export interface CustomerOrderSummary {
  orderNumber: string;
  status: string;
  createdAt: string;
  totalAmount: number;
}

export interface CustomerOrderItem {
  productName: string;
  quantity: number;
  price?: number;
  unit?: string;
}

export interface CustomerOrderDetail {
  orderNumber: string;
  status: string;
  createdAt: string;
  totalAmount: number;
  notes?: string;
  items: CustomerOrderItem[];
}

export interface MyOrdersParams {
  page?: number;
  limit?: number;
  status?: string;
  sortBy?: 'createdAt' | 'totalAmount' | 'status';
}

export interface MyOrdersResponse extends PaginatedResponse<CustomerOrderSummary> {}
