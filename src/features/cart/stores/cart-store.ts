import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CartState } from '@/features/cart/types/cart.types';

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (item, quantity = 1) => {
        const current = get().items;
        const existing = current.find((entry) => entry.productId === item.productId);

        if (existing) {
          set({
            items: current.map((entry) =>
              entry.productId === item.productId
                ? { ...entry, quantity: entry.quantity + quantity }
                : entry
            ),
          });
          return;
        }

        set({ items: [...current, { ...item, quantity }] });
      },
      updateQuantity: (productId, quantity) => {
        if (quantity <= 0) {
          set({ items: get().items.filter((item) => item.productId !== productId) });
          return;
        }

        set({
          items: get().items.map((item) =>
            item.productId === productId ? { ...item, quantity } : item
          ),
        });
      },
      removeItem: (productId) => {
        set({ items: get().items.filter((item) => item.productId !== productId) });
      },
      clearCart: () => set({ items: [] }),
    }),
    {
      name: 'storefront-cart',
      version: 1,
    }
  )
);
