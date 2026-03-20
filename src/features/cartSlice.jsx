import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    cartItem: [],
  },
  reducers: {
    addToCart: (state, action) => {
      state.cartItem.push(action.payload);
    },
    removeFromCart: (state, action) => {
      state.cartItem = state.cartItem.filter((item, i) => i !== action.payload );
    },
    clearCart:(state) => {
      state.cartItem = [];
    }
  },
});

export const { addToCart, removeFromCart, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
