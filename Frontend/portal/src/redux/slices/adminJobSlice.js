import { createSlice } from "@reduxjs/toolkit";


const adminJobSlice = createSlice({
    name: 'adminJob',
    initialState: {
        allAdminJobs: [],
        adminJobSearchByTexts: null,
    },
    reducers:{
        setAllAdminJobs: (state, action) => {
            state.allAdminJobs = action.payload;
        },
        adminJobSearchByText: (state, action) => {
            state.adminJobSearchByTexts = action.payload;
        }
    }
});

export const {setAllAdminJobs, adminJobSearchByText} = adminJobSlice.actions;
export default adminJobSlice.reducer;