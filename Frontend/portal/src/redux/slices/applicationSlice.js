import { createSlice } from "@reduxjs/toolkit";


const applicationSlice = createSlice({
    name: 'application',
    initialState: {
        applicants: [],
        appliedJobByUser: [],
    },
    reducers: {
        setApplicants: (state, action) => {
            state.applicants = action.payload;
        },
        setAppliedJobByUser: (state, action) => {
            state.appliedJobByUser = action.payload;
        }
    }
});

export const {setApplicants, setAppliedJobByUser} = applicationSlice.actions;
export default applicationSlice.reducer;