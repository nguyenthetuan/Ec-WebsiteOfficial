import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { addProductToCart, getCart } from "../api/cart";
import { CartData } from "@/types/cart";

const initialState = {
  CartId: 0,
  UserId: 0,
  Products: [] as CartData["Products"],
  TotalItems: 0,
  TotalAmount: 0,
  status: "idle" as "idle" | "loading" | "succeeded" | "failed",
  errorMessage: "",
};

export const fetchCart = createAsyncThunk<CartData, number>(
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
      const data = await addProductToCart(userId, productId);
      console.log("Data:", data);
      return data;
    } catch (error: any) {
      return rejectWithValue(error.message || "Failed to add to cart");
    }
  }
);

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    clearCart: (state) => {
      state.CartId = 0;
      state.UserId = 0;
      state.Products = [];
      state.TotalItems = 0;
      state.TotalAmount = 0;
      state.status = "idle";
      state.errorMessage = "";
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCart.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchCart.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.CartId = action.payload.CartId;
        state.UserId = action.payload.UserId;
        state.TotalItems = action.payload.TotalItems;
        state.TotalAmount = action.payload.TotalAmount;
        state.Products = action.payload.Products;
      })
      .addCase(fetchCart.rejected, (state, action) => {
        state.status = "failed";
        state.errorMessage = action.payload as string;
      })

      .addCase(addToCart.fulfilled, (state, action) => {
        console.log("AddToCart payload:", action.payload);

        // Since backend returns only totals, just update totals
        state.TotalItems = action.payload.TotalItems ?? state.TotalItems;
        state.TotalAmount = action.payload.TotalAmount ?? state.TotalAmount;

        // Optional: don't touch Products, it will stay from last fetch
      });
  },
});

export const { clearCart } = cartSlice.actions;
export default cartSlice.reducer;
