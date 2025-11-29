import {
  createSlice,
  createAsyncThunk,
} from "@reduxjs/toolkit";
import axiosInstance from "../../API/Instance/AxiosInstance";
import { userEnd } from "../../API/End_point";

export const fetchUsers = createAsyncThunk(
  "users/fetchUsers",
  async (_, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem("access_token");
      if (!token) throw new Error("You are not authenticated,please login first");

      const res = await axiosInstance.get(userEnd.create, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      
      return res.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const deleteUserById = createAsyncThunk(
  "users/deleteUser",
  async (id, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem("access_token");
     if (!token) throw new Error("You are not authenticated,please login first");

      const res = await axiosInstance.delete(`users/${id}/${userEnd.delete}`,{
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
      return { id, data: res.data };
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

const usersSlice = createSlice({
  name: "users",
  initialState: { count: 0, list: [], loading: false, error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.loading = true;
        state.list=[];
        state.error = null;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.loading = false;
        if (Array.isArray(action.payload)) {
          state.list = action.payload;
          state.count = action.payload.length;
        } else if (action.payload && typeof action.payload === "object") {
          state.count =
            action.payload.count ??
            (action.payload.results ? action.payload.results.length : 0);
          state.list =
            action.payload.results ??
            action.payload.list ??
            action.payload.users ??
            [];
        } else {
          state.list = [];
          state.count = 0;
        }
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(deleteUserById.fulfilled, (state, action) => {
        const id = action.payload.id;
        state.list = state.list.filter(
          (u) => String(u.id) !== String(id) && String(u.pk) !== String(id)
        );
        state.count = Math.max(0, (state.count || state.list.length) - 1);
      });
  },
});

export default usersSlice.reducer