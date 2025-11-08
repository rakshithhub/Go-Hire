import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { COMPANY_API_END_POINT } from "../../components/utils/constant";

// export const fetchCompany = createAsyncThunk("company/fetchCompany", async (companyId) => {
//     try {
//         const res = await axios.get(`${COMPANY_API_END_POINT}/get/${companyId}`, {withCredentials: true});

//         if(res.data.success){
//             return res.data.company;
//         }
//     } catch (error) {
//         return error;
//     }
// });

const companySlice = createSlice({
    name: 'company',
    initialState:{
        // loading: false,
        company: null,
        companies: [],
        // error: null,
        searchCompanyByTexts:"",
    },
    reducers:{
        setCompany: (state, action) => {
            state.company = action.payload;
        },
        setCompanies: (state, action) => {
            state.companies = action.payload;
        },
        setCompanyByText: (state, action) => {
            state.searchCompanyByTexts = action.payload;
        }
    },
    // extraReducers: (builder) => {
    //     builder
    //         .addCase(fetchCompany.pending, (state) => {
    //             state.loading = true;
    //             state.error = null;
    //         })
    //         .addCase(fetchCompany.fulfilled, (state, action) => {
    //             state.loading = false;
    //             state.company = action.payload;
    //         })
    //         .addCase(fetchCompany.rejected, (state, action) => {
    //             state.loading = false;
    //             state.error = action.payload;
    //         });
    // }
});

export const {setCompany, setCompanies, setCompanyByText} = companySlice.actions;
export default companySlice.reducer;