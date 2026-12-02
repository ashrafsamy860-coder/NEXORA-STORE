import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { CartLine, Product } from "@/types/product";
interface CartState { items: CartLine[]; }
const initialState: CartState = { items: [] };
const cartSlice = createSlice({
  name: "cart", initialState,
  reducers: {
    hydrateCart: (_state, action: PayloadAction<CartLine[]>) => ({ items: action.payload }),
    addToCart: (state, action: PayloadAction<Product>) => {
      const line = state.items.find(x => x.product.id === action.payload.id);
      if (line) line.quantity = Math.min(line.quantity + 1, line.product.stock);
      else state.items.push({ product: action.payload, quantity: 1 });
    },
    removeFromCart: (state, action: PayloadAction<number>) => {
      state.items = state.items.filter(x => x.product.id !== action.payload);
    },
    setQuantity: (state, action: PayloadAction<{id: number; quantity: number}>) => {
      const line = state.items.find(x => x.product.id === action.payload.id);
      if (line) line.quantity = Math.max(1, Math.min(action.payload.quantity, line.product.stock));
    },
    clearCart: state => { state.items = []; }
  }
});
export const { hydrateCart, addToCart, removeFromCart, setQuantity, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
