import { createSlice, PayloadAction } from "@reduxjs/toolkit";
interface WishlistState { ids: number[]; }
const wishlistSlice = createSlice({
  name: "wishlist", initialState: { ids: [] } as WishlistState,
  reducers: {
    hydrateWishlist: (_state, action: PayloadAction<number[]>) => ({ ids: action.payload }),
    toggleWishlist: (state, action: PayloadAction<number>) => {
      state.ids = state.ids.includes(action.payload) ? state.ids.filter(id => id !== action.payload) : [...state.ids, action.payload];
    }
  }
});
export const { hydrateWishlist, toggleWishlist } = wishlistSlice.actions;
export default wishlistSlice.reducer;
