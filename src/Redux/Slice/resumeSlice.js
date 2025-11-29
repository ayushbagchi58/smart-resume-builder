import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "../../API/Instance/AxiosInstance";
import { resumeEnd_url } from "../../API/End_point";



export const createResume = createAsyncThunk(
    "resume/createResume",
    async (formData, { rejectWithValue }) => {
        try {
            const token = localStorage.getItem("access_token");
           if (!token) throw new Error("You are not authenticated,please login first");
            const response = await axiosInstance.post(resumeEnd_url, formData,
                { headers: { Authorization: `Bearer ${token}`, "Content-Type": "multipart/form-data" }, }
            );

            return response.data;
        } catch (error) {
            toast.error("Failed to save resume!");
            return rejectWithValue(error.response?.data || "Failed to create resume");
        }
    }
);

export const fetchResumes = createAsyncThunk(
    "resumes/fetchResumes",
    async (_, { rejectWithValue }) => {
        try {
            const token = localStorage.getItem("access_token");
           if (!token) throw new Error("You are not authenticated,please login first");
            const res = await axiosInstance.get(resumeEnd_url,
                { headers: { Authorization: `Bearer ${token}`}, }
            );
            return res.data;
        } catch (err) {
            if (err.response && err.response.data) return rejectWithValue(err.response.data);
            return rejectWithValue({ error: err.message || "Network error" });
        }
    }
);

const resumeSlice = createSlice({
    name: "resume",
    initialState: {
        data: [],
        loading: false,
        error: null,
    },
    extraReducers: (builder) => {
        builder
            .addCase(createResume.pending, (state) => {
                state.loading = true;
                state.data = []
                state.error = null;
            })
            .addCase(createResume.fulfilled, (state, action) => {
                state.loading = false;
                state.data = action.payload;
                state.error = null
            })
            .addCase(createResume.rejected, (state, action) => {
                state.loading = false;
                state.data = []
                state.error = action.payload;
            })
            .addCase(fetchResumes.pending, (state) => {
                state.loading = true;
                state.data=[]
                state.error = null;
            })
        .addCase(fetchResumes.fulfilled, (state, action) => {
            state.loading = false;
            state.data=action.payload
            state.error=null;
        })
        .addCase(fetchResumes.rejected, (state, action) => {
            state.loading = false;
            state.data=[]
            state.error = action.payload;
        });
},
});

export default resumeSlice.reducer;