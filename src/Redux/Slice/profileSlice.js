import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../API/Instance/AxiosInstance";
import { profileEnd} from "../../API/End_point";
import { toast } from "react-toastify";
// Create profile
export const createProfile = createAsyncThunk(
  "profile/createProfile",
  async (formData, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem("access_token");
      if (!token) throw new Error("You are not authenticated,please login first");
      const res = await axiosInstance.post(profileEnd, formData, {
        headers: { Authorization: `Bearer ${token}`,'Content-Type': 'multipart/form-data' },
      });
      return res.data;
    } catch (error) {
      const msg = error.response?.data?.detail || error.message;
      toast.error(msg);
      return rejectWithValue(msg);
    }
  }
);

//fetch profile
export const fetchProfile = createAsyncThunk(
  "profile/fetchProfile",
  async (_, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem("access_token");
     if (!token) throw new Error("You are not authenticated,please login first");
      const res = await axiosInstance.get(profileEnd, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return res.data;
    } catch (error) {
      const msg = error.response?.data?.detail || error.message;
      return rejectWithValue(msg);
    }
  }
);

const profileSlice = createSlice({
  name: "profile",
  initialState: {
    profile: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(createProfile.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createProfile.fulfilled, (state, action) => {
        state.loading = false;
        state.profile = action.payload;
        state.error = null;
      })
      .addCase(createProfile.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(fetchProfile.pending,(state)=>{
        state.loading=true;
        state.profile=[];
        state.error=null;
      })
      .addCase(fetchProfile.fulfilled,(state,action)=>{
        state.loading=false;
        state.profile=action.payload;
        state.error=null;
      })
      .addCase(fetchProfile.rejected,(state,action)=>{
        state.loading=false;
        state.profile=[];
        state.error=action.payload;
      })
  },
});

export default profileSlice.reducer;
