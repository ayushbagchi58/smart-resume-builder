import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { tempEnd_url } from "../../API/End_point";
import axiosInstance from "../../API/Instance/AxiosInstance";

//thunk for templates
export const fetchTemplates = createAsyncThunk(
  "templates/fetchTemplates",
  async (_, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem("access_token");
     if (!token) throw new Error("You are not authenticated,please login first");

      const res = await axiosInstance.get(tempEnd_url, {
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

const templateSlice = createSlice({
  name: "templates",
  initialState: {
    data: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchTemplates.pending, (state) => {
        state.loading = true;
        state.data=[];
        state.error = null;
      })
      .addCase(fetchTemplates.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
        state.error=null;
      })
      .addCase(fetchTemplates.rejected, (state, action) => {
        state.loading = false;
        state.data=[];
        state.error = action.payload;
      });
  },
});

export default templateSlice.reducer;