import { createSlice, nanoid } from "@reduxjs/toolkit";

const savedTheme = localStorage.getItem("socialsphere-theme");
const initialTheme = savedTheme || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");

const uiSlice = createSlice({
  name: "ui",
  initialState: {
    theme: initialTheme,
    createPostOpen: false,
    toasts: [],
  },
  reducers: {
    toggleTheme: (state) => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      localStorage.setItem("socialsphere-theme", state.theme);
    },
    openCreatePost: (state) => {
      state.createPostOpen = true;
    },
    closeCreatePost: (state) => {
      state.createPostOpen = false;
    },
    addToast: {
      reducer: (state, action) => {
        state.toasts.push(action.payload);
      },
      prepare: (message, type = "success") => ({
        payload: { id: nanoid(), message, type },
      }),
    },
    removeToast: (state, action) => {
      state.toasts = state.toasts.filter((toast) => toast.id !== action.payload);
    },
  },
});

export const { toggleTheme, openCreatePost, closeCreatePost, addToast, removeToast } = uiSlice.actions;
export default uiSlice.reducer;
