
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface WishlistItem {
  id: string | number;
  name: string;
  price: number;
  image: string;
}

interface WishlistState {
  items: WishlistItem[];
}

const initialState: WishlistState = {
  items: [],
};

const wishlistSlice = createSlice({
  name: "wishlist",
  initialState,
  reducers: {
    loadWishlist: (state, action: PayloadAction<WishlistItem[]>) => {
      state.items = action.payload;
    },

    addToWishlist: (state, action: PayloadAction<WishlistItem>) => {
      const exists = state.items.find(
        (item) => item.id === action.payload.id
      );

      if (!exists) {
        state.items.push(action.payload);
      }
    },

    removeFromWishlist: (
      state,
      action: PayloadAction<string | number>
    ) => {
      state.items = state.items.filter(
        (item) => item.id !== action.payload
      );
    },

    clearWishlist: (state) => {
      state.items = [];
    },
  },
});

export const {
  addToWishlist,
  removeFromWishlist,
  clearWishlist,
  loadWishlist,
} = wishlistSlice.actions;

export default wishlistSlice.reducer;
