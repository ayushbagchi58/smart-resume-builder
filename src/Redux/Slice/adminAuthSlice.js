import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { toast } from "react-toastify";
import axiosInstance from "../../API/Instance/AxiosInstance";
import { adminAuthEnd } from "../../API/End_point";


// Admin Signup Thunk
export const adminSignup = createAsyncThunk(
  "adminAuth/adminSignup",
  async (formData, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.post(adminAuthEnd.signup, formData);
      return res.data;
    } catch (error) {
      const msg =
        error.response?.data?.message || "Admin signup failed. Try again.";
      toast.error(msg);
      return rejectWithValue(msg);
    }
  }
);
// Admin Login Thunk
export const adminLogin = createAsyncThunk(
  "adminAuth/adminLogin",
  async (formData, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.post(adminAuthEnd.login, formData);
      return {
        access_token: res.data.access_token,
        refresh_token: res.data.refresh_token,
      };
    } catch (error) {
      const message =
        error.response?.data?.message || "Invalid credentials. Try again!";
      toast.error(message);
      return rejectWithValue(message);
    }
  }
);

//Admin logout thunk
export const AdminLogout = createAsyncThunk(
  "adminAuth/adminLogout",
  async (_, { getState, rejectWithValue }) => {
    try {
      const token = getState().auths.user?.access_token;
      if (!token) {
        throw new Error("No authentication token found");
      }

      const res = await axiosInstance.post(
        adminAuthEnd.logout,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );


      return res.data;
    } catch (err) {
      const message =
        err.response?.data?.detail ||
        err.response?.data?.message
      console.error("Logout Error:", err.response?.data);
      toast.error(message);
      return rejectWithValue(message);
    }
  }
);

const adminAuthSlice = createSlice({
  name: "adminAuths",
  initialState: {
    admin: [],
    loading: false,
    error: null,
    isAuthenticated: false,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
    //signup
      .addCase(adminSignup.pending, (state) => {
        state.loading = true;
        state.admin=[]
        state.error = null;
      })
      .addCase(adminSignup.fulfilled, (state, action) => {
        state.loading = false;
        state.admin = action.payload;
        state.error=null;
      })
      .addCase(adminSignup.rejected, (state, action) => {
        state.loading = false;
        state.admin=[];
        state.error = action.payload;
      })
      //login
      .addCase(adminLogin.pending, (state) => {
        state.loading = true;
        state.admin = [];
        state.isAuthenticated = false;
        state.error = null;
      })
      .addCase(adminLogin.fulfilled, (state, action) => {
        state.loading = false;
        state.admin = {
          access_token: action.payload.access_token,
          refresh_token: action.payload.refresh_token,
        };
        state.isAuthenticated = true;
        state.error = null;
        localStorage.setItem("access_token", action.payload.access_token);
      })
      .addCase(adminLogin.rejected, (state, action) => {
        state.loading = false;
        state.admin = [];
        state.isAuthenticated = false;
        state.error = action.payload;
      })
      //logout
        .addCase(AdminLogout.pending, (state) => {
              state.loading = true;
              state.admin = [];
              state.isAuthenticated = true;
              state.error = null;
            })
            .addCase(AdminLogout.fulfilled, (state) => {
              state.loading = false;
              state.admin = [];
              state.isAuthenticated = false;
              state.error = null;
              localStorage.removeItem("access_token");
            })
            .addCase(AdminLogout.rejected, (state, action) => {
              state.loading = false;
              state.admin = [];
              state.isAuthenticated = false;
              state.error = action.payload;
              localStorage.removeItem("access_token");
            })
  },
});

export default adminAuthSlice.reducer;