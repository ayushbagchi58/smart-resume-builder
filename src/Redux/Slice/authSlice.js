import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { toast } from "react-toastify";
import axiosInstance from "../../API/Instance/AxiosInstance";
import { authEnd } from "../../API/End_point";

// Thunk for signup
export const signupUser = createAsyncThunk(
  "auths/signupUser",
  async (formData, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.post(authEnd.signup, formData);
      return res.data;
    } catch (err) {
      const message = err.response?.data?.message;
      console.error("Signup Error:", err.response?.data);
      toast.error(message);
      return rejectWithValue(message);
    }
  }
);

// Thunk for login
export const loginUser = createAsyncThunk(
  "auths/loginUser",
  async (formData, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.post(authEnd.login, formData);
      return {
        access_token: res.data.access_token,
        refresh_token: res.data.refresh_token,
      };
    } catch (err) {
      const message = err.response?.data?.message || "Login failed";
      console.error("Login Error:", err.response?.data);
      toast.error(message);
      return rejectWithValue(message);
    }
  }
);

// Thunk for logout
export const logoutUser = createAsyncThunk(
  "auths/logoutUser",
  async (_, { getState, rejectWithValue }) => {
    try {
      const token = getState().auths.user?.access_token;
      if (!token) {
        throw new Error("No authentication token found");
      }

      const res = await axiosInstance.post(
        authEnd.logout,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      return res.data;
    } catch (err) {
      const message = err.response?.data?.detail || err.response?.data?.message;
      console.error("Logout Error:", err.response?.data);
      toast.error(message);
      return rejectWithValue(message);
    }
  }
);

const storedAccessToken = localStorage.getItem("access_token");
const storedRefreshToken = localStorage.getItem("refresh_token");

const authSlice = createSlice({
  name: "auths",
  initialState: {
    user: storedAccessToken
      ? { access_token: storedAccessToken, refresh_token: storedRefreshToken }
      : [],
    loading: false,
    error: null,
    isAuthenticated: !!storedAccessToken,
  },
  reducers: {},
  extraReducers: (builder) => {
    // Signup
    builder
      .addCase(signupUser.pending, (state) => {
        state.loading = true;
        state.user = [];
        state.error = null;
      })
      .addCase(signupUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user.push(action.payload);
        state.error = null;
      })
      .addCase(signupUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.user = [];
      })

      // Login
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.user = [];
        state.isAuthenticated = false;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = {
          access_token: action.payload.access_token,
          refresh_token: action.payload.refresh_token,
        };
        state.isAuthenticated = true;
        state.error = null;

        localStorage.setItem("access_token", action.payload.access_token);
        localStorage.setItem("refresh_token", action.payload.refresh_token);
      })

      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.user = [];
        state.isAuthenticated = false;
        state.error = action.payload;
      })

      // Logout
      .addCase(logoutUser.pending, (state) => {
        state.loading = true;
        state.user = [];
        state.isAuthenticated = true;
        state.error = null;
      })
      .addCase(logoutUser.fulfilled, (state) => {
        state.loading = false;
        state.user = [];
        state.isAuthenticated = false;
        state.error = null;
        localStorage.removeItem("access_token");
        localStorage.removeItem("refresh_token");
      })

      .addCase(logoutUser.rejected, (state, action) => {
        state.loading = false;
        state.user = [];
        state.isAuthenticated = false;
        state.error = action.payload;
        localStorage.removeItem("access_token");
      });
  },
});

export default authSlice.reducer;
