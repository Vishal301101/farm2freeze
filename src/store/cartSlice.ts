import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Product } from "@/data/products";

export interface CartLine {
  product: Product;
  qty: number;
}

interface CartState {
  lines: CartLine[];
  isOpen: boolean;
}

const initialState: CartState = {
  lines: [],
  isOpen: false,
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart(state, action: PayloadAction<{ product: Product; qty?: number }>) {
      const { product, qty = 1 } = action.payload;
      const existing = state.lines.find((l) => l.product.id === product.id);
      if (existing) {
        existing.qty += qty;
      } else {
        state.lines.push({ product, qty });
      }
    },
    removeFromCart(state, action: PayloadAction<string>) {
      state.lines = state.lines.filter((l) => l.product.id !== action.payload);
    },
    setQty(state, action: PayloadAction<{ id: string; qty: number }>) {
      const line = state.lines.find((l) => l.product.id === action.payload.id);
      if (!line) return;
      line.qty = Math.max(1, action.payload.qty);
    },
    openCart(state) {
      state.isOpen = true;
    },
    closeCart(state) {
      state.isOpen = false;
    },
    toggleCart(state) {
      state.isOpen = !state.isOpen;
    },
    clearCart(state) {
      state.lines = [];
    },
  },
});

export const {
  addToCart,
  removeFromCart,
  setQty,
  openCart,
  closeCart,
  toggleCart,
  clearCart,
} = cartSlice.actions;

export default cartSlice.reducer;
