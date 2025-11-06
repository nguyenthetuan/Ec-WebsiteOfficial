import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { addProductToCart, getCart, removeProductFromCart } from "../api/cart";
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
// 🔹 Fetch user's cart
//
export const fetchCart = createAsyncThunk<CartData, number>(
  "cart/fetchCart",
  async (userId, { rejectWithValue }) => {
    try {
      return await getCart(userId);
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

//
// 🔹 Add product to cart
//
export const addToCart = createAsyncThunk(
  "cart/addToCart",
  async (
    { userId, productId }: { userId: number; productId: number },
    { rejectWithValue }
  ) => {
    try {
      const data = await addProductToCart(userId, productId);
      if (data.Success === false) rejectWithValue(data.Message);
      return data;
    } catch (error: any) {
      return rejectWithValue(error.message || "Failed to add to cart");
    }
  }
);

//
// 🔹 Remove products from cart (optimistic)
//
export const removeFromCart = createAsyncThunk(
  "cart/removeFromCart",
  async (
    { userId, productIds }: { userId: number; productIds: number[] },
    { rejectWithValue }
  ) => {
    try {
      // 🔸 Call backend
      const data = await removeProductFromCart(userId, productIds);
      return { data, productIds };
    } catch (error: any) {
      return rejectWithValue(error.message || "Failed to remove from cart");
    }
  },
  {
    condition: ({ productIds }, { getState }: any) => {
      const { cart } = getState();
      if (cart.status === "loading" || !productIds?.length) return false;
      return true;
    },
  }
);

//
// 🧩 Slice
//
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

      if (typeof window !== "undefined") {
        localStorage.removeItem("pakku_cart");
      }
    },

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
    },
    decreaseTotalItems: (state) => {
      state.TotalItems = state.TotalItems - 1;
    },
  },

  extraReducers: (builder) => {
    builder
      // 🟡 Fetch Cart
      .addCase(fetchCart.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchCart.fulfilled, (state, action) => {
        state.status = "succeeded";
        Object.assign(state, action.payload);

        if (typeof window !== "undefined") {
          localStorage.setItem("pakku_cart", JSON.stringify(action.payload));
        }
      })
      .addCase(fetchCart.rejected, (state, action) => {
        state.status = "failed";
        state.errorMessage = action.payload as string;
      })

      // 🟢 Add To Cart
      .addCase(addToCart.fulfilled, (state, action) => {
        state.TotalItems = action.payload.Data.TotalItems ?? state.TotalItems;
        state.TotalAmount =
          action.payload.Data.TotalAmount ?? state.TotalAmount;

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

      .addCase(removeFromCart.pending, (state, action) => {
        const { productIds } = action.meta.arg;

        state.Products = state.Products.filter((p) => {
          const id = p.Product?.ID;
          return !productIds.includes(id);
        });

        state.TotalItems = state.Products.length;
        state.TotalAmount = state.Products.reduce(
          (sum, p) => sum + (p.TotalPrice || 0),
          0
        );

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
      .addCase(removeFromCart.fulfilled, (state, action) => {
        // Sync with server totals if response includes them
        const updated = action.payload.data;
        state.TotalItems = updated.TotalItems ?? state.TotalItems;
        state.TotalAmount = updated.TotalAmount ?? state.TotalAmount;
      })
      .addCase(removeFromCart.rejected, (state, action) => {
        state.errorMessage = action.payload as string;
        // Optional: trigger a UI toast saying "Failed to remove item"
      });
  },
});

export const { clearCart, setCartFromCache, decreaseTotalItems } =
  cartSlice.actions;
export default cartSlice.reducer;
