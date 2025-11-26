import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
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
export const fetchCart = createAsyncThunk<CartData>(
  "cart/fetchCart",
  async (_, { rejectWithValue }) => {
    try {
      const res = await fetch("/api/cart/by-user");
      const data = await res.json();

      if (!res.ok) throw new Error(data.message || "Login failed");
      return data;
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
  async (productId: number, { rejectWithValue }) => {
    try {
      // Get userId from localStorage as fallback
      const userId = typeof window !== "undefined" 
        ? localStorage.getItem("userId") 
        : null;
      
      const res = await fetch("/api/cart/add-product", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          productId,
          ...(userId && { userId: Number(userId) }) // Include userId if available
        }),
      });
      const data = await res.json();
      if (!data.success) {
        if (res.status === 401) {
          window.location.href = "/auth/signin";
          return;
        }
        return rejectWithValue("Product already in cart");
      }
      return data;
    } catch (error: any) {
      return rejectWithValue("Unauthorization");
    }
  }
);

//
// 🔹 Remove products from cart (optimistic)
//
export const removeFromCart = createAsyncThunk(
  "cart/removeFromCart",
  async (productIds: number[], { rejectWithValue }) => {
    try {
      const res = await fetch("/api/cart/remove-product", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productIds }),
      });
      const data = await res.json();

      if (!res.ok) throw new Error(data.message);
      return data;
    } catch (error: any) {
      return rejectWithValue(error.message || "Failed to remove from cart");
    }
  },
  {
    condition: (productIds, { getState }: any) => {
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
        state.TotalItems = action.payload.TotalItems ?? state.TotalItems;
        state.TotalAmount = action.payload.TotalAmount ?? state.TotalAmount;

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
        const productIds = action.meta.arg;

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
        const updated = action.payload;
        console.log("Data: ", action.payload);
        state.TotalItems = updated.Data.TotalItems ?? state.TotalItems;
        state.TotalAmount = updated.Data.TotalAmount ?? state.TotalAmount;
      })
      .addCase(removeFromCart.rejected, (state, action) => {
        state.errorMessage = action.payload as string;
      });
  },
});

export const { clearCart, setCartFromCache, decreaseTotalItems } =
  cartSlice.actions;
export default cartSlice.reducer;
