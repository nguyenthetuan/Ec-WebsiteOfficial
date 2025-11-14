import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

interface AuthState {
  email: string | null;
  token: string | null;
  userId: string | null;
  loading: boolean;
  error: string | null;
}

const initialState: AuthState = {
  email: typeof window !== "undefined" ? localStorage.getItem("email") : null,
  token: typeof window !== "undefined" ? localStorage.getItem("token") : null,
  userId: typeof window !== "undefined" ? localStorage.getItem("userId") : null,
  loading: false,
  error: null,
};

export const loginUser = createAsyncThunk(
  "auth/loginUser",
  async ({ email, password }: { email: string; password: string }) => {
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json();

    if (!res.ok) throw new Error(data.message || "Login failed");
    return data;
  }
);

export const logoutUser = createAsyncThunk("auth/logoutUser", async () => {
  const res = await fetch("/api/auth/logout", {
    method: "POST",
  });
  const data = await res.json();

  if (!res.ok) throw new Error(data.message || "Login failed");
  window.location.href = "/";
  return data;
});

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout: (state) => {
      state.email = null;
      state.token = null;
      state.userId = null;
      localStorage.removeItem("email");
      localStorage.removeItem("token");
      localStorage.removeItem("userId");
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.email = action.payload.email;
        state.token = action.payload.token;
        state.userId = action.payload.userId
          ? String(action.payload.userId)
          : null;
        localStorage.setItem("email", action.payload.email);
        if (action.payload.token) {
          localStorage.setItem("token", action.payload.token);
        }
        if (action.payload.userId) {
          localStorage.setItem("userId", String(action.payload.userId));
        }
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Login failed";
      })
      .addCase(logoutUser.fulfilled, (state) => {
        state.email = null;
        state.token = null;
        state.userId = null;
        localStorage.removeItem("email");
        localStorage.removeItem("token");
        localStorage.removeItem("userId");
      });
  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
