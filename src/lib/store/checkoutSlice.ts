import type { Product } from "@/types/product";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

type InitialState = {
  product: Product | null;
};

const initialState: InitialState = {
  product: null,
};

export const checkoutSlice = createSlice({
  name: "checkout",
  initialState,
  reducers: {
    addProduct: (state, action: PayloadAction<Product>) => {
      state.product = action.payload;
    },
    removeProduct: (state) => {
      state.product = null;
    },
  },
});

export const { addProduct, removeProduct } = checkoutSlice.actions;
export default checkoutSlice.reducer;
