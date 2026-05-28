import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { userApi } from "../api/userApi";

export const loadCurrentUser = createAsyncThunk("auth/loadCurrentUser", async (_, { rejectWithValue }) => {
  try {
    const response = await userApi.getMe();
    return response.data.user;
  } catch (error) {
    return rejectWithValue(error.response?.status);
  }
});

const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: null,
    initialized: false,
    loading: false,
  },
  reducers: {
    setUser: (state, action) => {
      state.user = action.payload;
      state.initialized = true;
    },
    clearUser: (state) => {
      state.user = null;
      state.initialized = true;
    },
    updateUser: (state, action) => {
      state.user = { ...state.user, ...action.payload };
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadCurrentUser.pending, (state) => {
        state.loading = true;
      })
      .addCase(loadCurrentUser.fulfilled, (state, action) => {
        state.user = action.payload;
        state.loading = false;
        state.initialized = true;
      })
      .addCase(loadCurrentUser.rejected, (state) => {
        state.user = null;
        state.loading = false;
        state.initialized = true;
      });
  },
});

export const { setUser, clearUser, updateUser } = authSlice.actions;
export default authSlice.reducer;
