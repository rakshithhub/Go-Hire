import { createSlice } from "@reduxjs/toolkit";


const jobSlice = createSlice({
    name: 'job',
    initialState: {
        jobs: [],
        job: null,
        searchQuery: [],
    },
    reducers: {
        setAllJobs: (state, action) => {
            state.jobs = action.payload;
        },
        setJob: (state, action) => {
            state.job = action.payload;
        },
        setSearchQuery: (state, action) => {
            state.searchQuery = action.payload;
        }
    }
});

export const { setAllJobs, setJob, setSearchQuery } = jobSlice.actions;
export default jobSlice.reducer;