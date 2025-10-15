import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { addProductToCart, getCart } from "../api/cart";

const initialState = {
  TotalItems: 0,
  TotalAmount: 0,
  Products: [],
  status: "idle",
};

export const fetchCart = createAsyncThunk(
  "cart/fetchCart",
  async (userId: number, { rejectWithValue }) => {
    try {
      return await getCart(userId);
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

export const addToCart = createAsyncThunk(
  "cart/addToCart",
  async (
    { userId, productId }: { userId: number; productId: number },
    { rejectWithValue }
  ) => {
    try {
      return await addProductToCart(userId, productId);
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCart.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchCart.fulfilled, (state, action: PayloadAction<any>) => {
        state.status = "idle";
        state.Products = action.payload.Products || [];
        state.TotalAmount = action.payload.TotalAmount || 0;
        state.TotalItems = action.payload.TotalItems || 0;
      })
      .addCase(fetchCart.rejected, (state, action) => {
        state.status = "error";
        state.errorMessage = action.payload as string;
      })

      // addToCart
      .addCase(addToCart.fulfilled, (state, action) => {
        state.Products = action.payload.Data.Products;
        state.TotalItems = action.payload.Data.TotalItems;
        state.TotalAmount = action.payload.Data.TotalAmount;
      });
  },
});

export default cartSlice.reducer;
