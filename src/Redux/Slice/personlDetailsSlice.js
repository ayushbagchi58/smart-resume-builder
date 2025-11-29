import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "../../API/Instance/AxiosInstance";
import { toast } from "react-toastify";

const personalDetailsEnd = "resumes/";

export const createPersonalDetails = createAsyncThunk(
  "personalDetails/createPersonalDetails",
  async ({ resumeId, data }, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem("access_token");
      if (!token) throw new Error("No token found. Please log in.");


      const formData = new FormData();
      Object.keys(data).forEach((key) => {
        formData.append(key, data[key]);
      });

      const response = await axiosInstance.post(
        `${personalDetailsEnd}${resumeId}/personal_details/`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );

      toast.success("Personal details saved successfully!");
      return response.data;
    } catch (error) {
      toast.error("Failed to save personal details!");
      return rejectWithValue(error.response?.data || "Failed to save details");
    }
  }
);

// Create Organisation Details
export const createOrganisation = createAsyncThunk(
  "personalDetails/createOrganisation",
  async ({ resumeId, data }, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem("access_token");
      if (!token) throw new Error("You are not authenticated,please login first");

      const response = await axiosInstance.post(
        `${personalDetailsEnd}${resumeId}/organisations/`,
        data,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      toast.success("Organisation saved successfully!");
      return response.data;
    } catch (error) {
      toast.error("Failed to save organisation!");
      return rejectWithValue(error.response?.data || "Failed to save organisation");
    }
  }
);

//  Create Interests
export const createInterest = createAsyncThunk(
  "personalDetails/createInterest",
  async ({ resumeId, data }, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem("access_token");
       if (!token) throw new Error("You are not authenticated,please login first");

      const response = await axiosInstance.post(
        `${personalDetailsEnd}${resumeId}/interests/`,
        data,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      toast.success("Interest saved successfully!");
      return response.data;
    } catch (error) {
      toast.error("Failed to save interest!");
      return rejectWithValue(error.response?.data || "Failed to save interest");
    }
  }
);

// Create Courses
export const createCourse = createAsyncThunk(
  "personalDetails/createCourse",
  async ({ resumeId, data }, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem("access_token");
       if (!token) throw new Error("You are not authenticated,please login first");
      const response = await axiosInstance.post(
        `${personalDetailsEnd}${resumeId}/courses/`,
        data,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      toast.success("Course saved successfully!");
      return response.data;
    } catch (error) {
      toast.error("Failed to save course!");
      return rejectWithValue(error.response?.data || "Failed to save course");
    }
  }
);

//  Skills
export const createSkill = createAsyncThunk(
  "personalDetails/createSkill",
  async ({ resumeId, data }, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem("access_token");
     if (!token) throw new Error("You are not authenticated,please login first");
      const response = await axiosInstance.post(
        `${personalDetailsEnd}${resumeId}/skills/`,
        data,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      toast.success("Skill saved successfully!"); 
      return response.data;
    } catch (error) {
      toast.error("Failed to save skill!");
      return rejectWithValue(error.response?.data || "Failed to save skill");
    }
  }
);

//  Educations
export const createEducation = createAsyncThunk(
  "personalDetails/createEducation",
  async ({ resumeId, data }, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem("access_token");
    if (!token) throw new Error("You are not authenticated,please login first");

      const response = await axiosInstance.post(
        `${personalDetailsEnd}${resumeId}/educations/`,
        data,
        { headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" } }
      );

      toast.success("Education saved successfully!");
      return response.data;
    } catch (error) {
      toast.error("Failed to save education!");
      return rejectWithValue(error.response?.data || "Failed to save education");
    }
  }
);

//  Project (FIXED)
export const createProject = createAsyncThunk(
  "personalDetails/createProject",
  async ({ resumeId, data }, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem("access_token");  
      if (!token) throw new Error("You are not authenticated,please login first");

      const response = await axiosInstance.post(
        `${personalDetailsEnd}${resumeId}/projects/`,
        data,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      toast.success("Project saved successfully!");
      return response.data;
    } catch (error) {
      toast.error("Failed to save project!");
      return rejectWithValue(error.response?.data || "Failed to save project");
    }
  }
);


//  Certificates
export const createCertificate = createAsyncThunk(
  "personalDetails/createCertificate",
  async ({ resumeId, data }, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem("access_token");
     if (!token) throw new Error("You are not authenticated,please login first");

      const response = await axiosInstance.post(
        `${personalDetailsEnd}${resumeId}/certificates/`,
        data,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      toast.success("Certificate saved successfully!");
      return response.data;
    } catch (error) {
      toast.error("Failed to save certificate!");
      return rejectWithValue(error.response?.data || "Failed to save certificate");
    }
  }
);


const personalDetailsSlice = createSlice({
  name: "personalDetails",
  initialState: {
    data: [],
    loading: false,
    error: null,
  },
  extraReducers: (builder) => {
    builder
      .addCase(createPersonalDetails.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createPersonalDetails.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(createPersonalDetails.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Organisations
      .addCase(createOrganisation.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createOrganisation.fulfilled, (state, action) => {
        state.loading = false;
        state.orgData = action.payload;
      })
      .addCase(createOrganisation.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Interests
      .addCase(createInterest.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createInterest.fulfilled, (state, action) => {
        state.loading = false;
        state.interestData = action.payload;
      })
      .addCase(createInterest.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Courses
      .addCase(createCourse.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createCourse.fulfilled, (state, action) => {
        state.loading = false;
        state.courseData = action.payload;
      })
      .addCase(createCourse.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Skills
      .addCase(createSkill.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createSkill.fulfilled, (state, action) => {
        state.loading = false;
        state.skillData = action.payload;
      })
      .addCase(createSkill.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Education
      .addCase(createEducation.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(createEducation.fulfilled, (state, action) => { state.loading = false; state.educationData = action.payload; })
      .addCase(createEducation.rejected, (state, action) => { state.loading = false; state.error = action.payload; })

      // Projects
      .addCase(createProject.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createProject.fulfilled, (state, action) => {
        state.loading = false;
        state.projectData = action.payload;
        state.error = null
      })
      .addCase(createProject.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Certificate
      .addCase(createCertificate.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(createCertificate.fulfilled, (state, action) => { state.loading = false; state.certificateData = action.payload; state.error = null })
      .addCase(createCertificate.rejected, (state, action) => { state.loading = false; state.error = action.payload; });

  },
});

export default personalDetailsSlice.reducer;