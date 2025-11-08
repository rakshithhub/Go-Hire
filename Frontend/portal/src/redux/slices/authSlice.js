import { createSlice } from "@reduxjs/toolkit";

const authSlice = createSlice({
    name: "auth",
    initialState: {
        loading: false,
        userData: null,
    },
    reducers: {
        setLoading: (state, action) => {
            state.loading = action.payload;
        },
        setData: (state, action) => {
            state.userData = action.payload;
        },
        logout: (state, action) => {
            state.userData = [];
            console.log(state.userData);
            
        }
    }
});

export const {setLoading, setData, logout} = authSlice.actions;
export default authSlice.reducer;