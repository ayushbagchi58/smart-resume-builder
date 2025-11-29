import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { tempEnd_url } from "../../API/End_point";
import axiosInstance from "../../API/Instance/AxiosInstance";

export const addTemplate = createAsyncThunk(
  "templates/addTemplate",
  async (formData, { rejectWithValue }) => {
    try {
       const token = localStorage.getItem("access_token");
     if (!token) throw new Error("You are not authenticated,please login first");

      const res = await axiosInstance.post(tempEnd_url, formData, {
        headers: {  Authorization: `Bearer ${token}`,"Content-Type": "multipart/form-data" },
      });
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

const addTemplatesSlice = createSlice({
  name: "templates",
  initialState: { list: [], loading: false, error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(addTemplate.pending, (state) => {
        state.loading = true;
        state.list=[];
        state.error = null;
      })
      .addCase(addTemplate.fulfilled, (state, action) => {
        state.loading = false;
        state.list=action.payload;
        state.error=null;
      })
      .addCase(addTemplate.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.list=[]
      });
  },
});

export default addTemplatesSlice.reducer