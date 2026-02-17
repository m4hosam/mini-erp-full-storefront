export interface CheckoutItemInput {
  productId: number;
  quantity: number;
}

export interface CheckoutPreviewInput {
  phone: string;
  couponCode?: string;
  items: CheckoutItemInput[];
}

export interface CheckoutPreviewResult {
  subtotal: number;
  discount: number;
  totalAmount: number;
  discountId?: number;
  discountCode?: string;
  discountName?: string;
  discountKind?: string;
}

export interface CheckoutInput {
  name: string;
  phone: string;
  address?: string;
  addressDetails?: string;
  area?: string;
  addressId?: number;
  notes?: string;
  paymentMethod: 'CASH';
  deliveryDistanceKM?: number;
  items: CheckoutItemInput[];
}

export interface CheckoutResult {
  orderNumber: string;
}
