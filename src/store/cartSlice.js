import { createSlice } from "@reduxjs/toolkit";

const initialState = [
  { id: 1, title: "Велосипед", count: 5 },
  { id: 2, title: "Самокат", count: 4 },
  { id: 3, title: "Гантели", count: 7 },
  { id: 4, title: "Ракетки", count: 1 },
];

const cartSlice = createSlice({
  name: "cart",
  initialState,

  reducers: {
    increment(state, action) {
      const item = state.find(
        item => item.id === action.payload
      );

      if (item.count < 25) {
        item.count++;
      }
    },

    decrement(state, action) {
      const item = state.find(
        item => item.id === action.payload
      );

      if (!item) return;

      item.count--;

      if (item.count < 1) {
        return state.filter(
          el => el.id !== action.payload
        );
      }
    },

    addItem(state, action) {
      state.push({
        id: Date.now(),
        title: action.payload,
        count: 1,
      });
    },
  },
});

export const {
  increment,
  decrement,
  addItem,
} = cartSlice.actions;

export default cartSlice.reducer;