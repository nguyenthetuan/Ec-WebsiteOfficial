import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import request from "../../service/request";

interface AuthState {
  email: string | null;
  token: string | null;
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
}

const initialState: AuthState = {
  email: typeof window !== 'undefined' ? localStorage.getItem("email") : null,
  token: typeof window !== 'undefined' ? localStorage.getItem("token") : null,
  status: "idle",
  error: null,
};

export const loginUser = createAsyncThunk(
  "auth/loginUser",
  async ({ username, password }: { username: string; password: string }) => {
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Login failed");
    console.log("Data from slice: ", data);
    return data;
  }
);

export const logoutUser = createAsyncThunk("auth/logoutUser", async () => {
  // (Optional) API call to invalidate token if your backend supports it
  localStorage.removeItem("email");
  localStorage.removeItem("token");
});

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout: (state) => {
      state.email = null;
      state.token = null;
      localStorage.removeItem("email");
      localStorage.removeItem("token");
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        console.log("Login fulfilled with payload: ", action.payload);
        state.status = "succeeded";
        state.email = action.payload.email;
        state.token = action.payload.token;
        localStorage.setItem("email", action.payload.email);
        localStorage.setItem("token", action.payload.token);
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.status = "failed";
        state.error = (action.payload as string) || "Login failed";
      })
      .addCase(logoutUser.fulfilled, (state) => {
        state.email = null;
        state.token = null;
      });
  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
