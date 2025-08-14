import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  allJobs: [],
  singleJob: {}, // Prevent null reference errors
  allAdminJobs: [],
  searchJobByText: "",
  allAppliedJobs: [],
  searchQuery: "",
};

const jobSlice = createSlice({
  name: "job",
  initialState,
  reducers: {
    // Set all jobs
    setAllJobs: (state, action) => {
      state.allJobs = action.payload;
    },

    // Set a single job
    setSingleJob: (state, action) => {
      console.log("Setting single job:", action.payload); // Debugging
      state.singleJob = action.payload;
    },

    // Reset single job
    resetSingleJob: (state) => {
      state.singleJob = {};
    },

    // Set all admin jobs
    setAllAdminJobs: (state, action) => {
      state.allAdminJobs = action.payload;
    },

    // Set search text for filtering jobs
    setSearchJobByText: (state, action) => {
      state.searchJobByText = action.payload;
    },

    // Set all applied jobs
    setAllAppliedJobs: (state, action) => {
      state.allAppliedJobs = action.payload;
    },

    // Set search query for job search
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
    },
  },
});

export const {
  setAllJobs,
  setSingleJob,
  resetSingleJob,
  setAllAdminJobs,
  setSearchJobByText,
  setAllAppliedJobs,
  setSearchQuery,
} = jobSlice.actions;

export default jobSlice.reducer;