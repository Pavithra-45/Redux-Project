import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// create asyn action
export const createUser = createAsyncThunk(
    "createUser",
    async(data, {rejectWithValue})=>{
        const response = await fetch("https://697afcfc0e6ff62c3c5a9d94.mockapi.io/crud",{
            method: "POST",
            headers:{
                "Content-Type": "application/json",
            },
            body: JSON.stringify(data)
        })

        try{
            const result  = await response.json();
            return result;
        }
        catch(error){
            return rejectWithValue(error);
        }
    })
 

export const userDetails = createSlice({
    name: "userDetails",
    initialState: {
        users: [],
        loading: false,
        error:null,
    },
    extraReducers: (builder) => {
        builder

        .addCase(createUser.pending, (state) => {
            state.loading = true;
        })

        .addCase(createUser.fulfilled, (state, action) => {
            state.loading = false;
            state.users.push(action.payload);
        })

        .addCase(createUser.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload;
        });
    }
});

export default userDetails.reducer