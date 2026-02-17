export interface CartItem {
  productId: number;
  nameEn: string;
  nameAr: string;
  price: number;
  quantity: number;
  imageUrl?: string | null;
  unit?: string;
}

export interface CartState {
  items: CartItem[];
  addItem: (item: Omit<CartItem, 'quantity'>, quantity?: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  removeItem: (productId: number) => void;
  clearCart: () => void;
}
