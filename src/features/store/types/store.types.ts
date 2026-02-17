import type { PaginatedResponse } from '@/types/api.types';

export interface StoreCategory {
  id: number;
  slug: string;
  nameEn: string;
  nameAr: string;
  description?: string;
}

export interface ProductCategoryInfo {
  id: number;
  slug?: string;
  nameEn: string;
  nameAr: string;
}

export interface StoreProductSummary {
  id: number;
  nameEn: string;
  nameAr: string;
  salePrice: number;
  unit?: string;
  type?: string;
  imageUrl?: string | null;
  isLowStock?: boolean;
  category?: ProductCategoryInfo;
}

export interface StoreProductDetail extends StoreProductSummary {
  descriptionEn?: string;
  descriptionAr?: string;
  shelfLifeDays?: number;
  requiresColdStorage?: boolean;
}

export interface StoreProductsParams {
  page?: number;
  limit?: number;
  categoryId?: number;
  search?: string;
  sortBy?: 'createdAt' | 'salePrice' | 'name' | 'id';
  sortOrder?: 'ASC' | 'DESC';
}

export interface StoreProductsResponse extends PaginatedResponse<StoreProductSummary> {}

export interface TrackOrderInput {
  orderNumber: string;
  phone: string;
}

export interface TrackedOrderItem {
  productName: string;
  quantity: number;
  unit?: string;
}

export interface TrackedOrder {
  orderNumber: string;
  status: string;
  createdAt: string;
  items: TrackedOrderItem[];
}
