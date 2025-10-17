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

//
// 🔹 Fetch user's cart from backend
//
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

//
// 🔹 Add product to cart (calls backend API)
//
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

//
// 🧩 Slice definition
//
const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    //
    // 🔹 Clear entire cart
    //
    clearCart: (state) => {
      state.CartId = 0;
      state.UserId = 0;
      state.Products = [];
      state.TotalItems = 0;
      state.TotalAmount = 0;
      state.status = "idle";
      state.errorMessage = "";
      // clear from localStorage as well
      if (typeof window !== "undefined") {
        localStorage.removeItem("pakku_cart");
      }
    },

    //
    // 🔹 Set cart from localStorage cache (for instant UI)
    //
    setCartFromCache: (
      state,
      action: PayloadAction<{
        Products: CartData["Products"];
        TotalItems: number;
        TotalAmount?: number;
      }>
    ) => {
      const cached = action.payload;
      state.Products = cached.Products || [];
      state.TotalItems = cached.TotalItems || 0;
      state.TotalAmount = cached.TotalAmount || 0;
      state.status = "idle";
    },
  },

  //
  // 🔹 Async reducers (server sync)
  //
  extraReducers: (builder) => {
    builder
      // 🟡 Fetch Cart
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

        // ✅ Save fresh cart to localStorage for next session
        if (typeof window !== "undefined") {
          localStorage.setItem(
            "pakku_cart",
            JSON.stringify({
              Products: state.Products,
              TotalItems: state.TotalItems,
              TotalAmount: state.TotalAmount,
            })
          );
        }
      })
      .addCase(fetchCart.rejected, (state, action) => {
        state.status = "failed";
        state.errorMessage = action.payload as string;
      })

      // 🟢 Add To Cart
      .addCase(addToCart.fulfilled, (state, action) => {
        // backend returns only totals — merge updates
        state.TotalItems = action.payload.TotalItems ?? state.TotalItems;
        state.TotalAmount = action.payload.TotalAmount ?? state.TotalAmount;

        // cache updated totals (keep same products)
        if (typeof window !== "undefined") {
          localStorage.setItem(
            "pakku_cart",
            JSON.stringify({
              Products: state.Products,
              TotalItems: state.TotalItems,
              TotalAmount: state.TotalAmount,
            })
          );
        }
      });
  },
});

export const { clearCart, setCartFromCache } = cartSlice.actions;
export default cartSlice.reducer;
