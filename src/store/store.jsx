import { configureStore, createSlice } from "@reduxjs/toolkit";
import authSlice from "../features/authSlice";
import toggleSlice from "../features/toggleSlice";
import cartSlice from "../features/cartSlice";

export let store = configureStore({
    reducer:{
        auth: authSlice,
        toggle: toggleSlice,
        cart: cartSlice,
    }
})