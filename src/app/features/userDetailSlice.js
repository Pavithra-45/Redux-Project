import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// create asyn action
export const createUser = createAsyncThunk(
    "createUser",
    async(data, {rejectWithValue})=>{
        try{
        const response = await fetch("https://697afcfc0e6ff62c3c5a9d94.mockapi.io/crud",{
            method: "POST",
            headers:{
                "Content-Type": "application/json",
            },
            body: JSON.stringify(data)
        });

            if (!response.ok) {
            throw new Error("Failed to create user");
        }

        return await response.json();
        }
        catch(error){
            return rejectWithValue(error);
        }
    })
 
    // read async action
    export const readUsers = createAsyncThunk(
        "readUsers",
        async(args, {rejectWithValue})=>{
            try{
                const response = await fetch("https://697afcfc0e6ff62c3c5a9d94.mockapi.io/crud")
                const result = await response.json();
                return result;
            }   
            catch(error){
                return rejectWithValue(error);
            }         
        }
    )

     // Delete async action
    export const deleteUsers = createAsyncThunk(
        "deleteUsers",
        async(id, {rejectWithValue})=>{
            try{
                const response = await fetch(`https://697afcfc0e6ff62c3c5a9d94.mockapi.io/crud/${id}`,
                {method: "DELETE"}
            );
                const result = await response.json();
                return result;
            }   
            catch(error){
                return rejectWithValue(error);
            }         
        }
    )
        // edit asyn action
    export const updateUser = createAsyncThunk(
        "updateUser",
        async(data, {rejectWithValue})=>{
            console.log("updateddata", data); 
            try{
            const response = await fetch(`https://697afcfc0e6ff62c3c5a9d94.mockapi.io/crud/${data.id}`,{
                method: "PUT",
                headers:{
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(data)
            });

                if (!response.ok) {
                throw new Error("Failed to create user");
            }
            
            return await response.json(); // This becomes action.payload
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
        //POST 
        .addCase(createUser.pending, (state) => {
            state.loading = true;
        })
        .addCase(createUser.fulfilled, (state, action) => {
            state.loading = false;
            state.users.push(action.payload);
        })

        .addCase(createUser.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload.message;
        })

            // READ 
        .addCase(readUsers.pending, (state) => {
            state.loading = true;
        })
        .addCase(readUsers.fulfilled, (state, action) => {
            state.loading = false;
            state.users = action.payload; 
        })
        .addCase(readUsers.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload.message;
        })

          // DELETE 
        .addCase(deleteUsers.pending, (state) => {
            state.loading = true;
        })
        .addCase(deleteUsers.fulfilled, (state, action) => {
            state.loading = false;
            
            const {id} = action.payload;

            if(id){
                state.users = state.users.filter((user)=> user.id !==id);

                console.log("delete action:", action.payload);
            }
        })
        .addCase(deleteUsers.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload.message;
        })

        //PUT 
        .addCase(updateUser.pending, (state) => {
            state.loading = true;
        })
        .addCase(updateUser.fulfilled, (state, action) => {
            state.loading = false;
            state.users = state.users.map((user)=>(
                user.id === action.payload.id ? action.payload : user
            ))
        })

        .addCase(updateUser.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload.message;
        })

    }
});

export default userDetails.reducer