// src/redux/slices/orderSlice.js
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  movie: null,
  date: null,
  time: null,
  location: null,
  seats: [],
  totalPrice: 0,
};

const orderSlice = createSlice({
  name: 'order',
  initialState,
  reducers: {
    setMovie(state, action) {
      state.movie = action.payload;
    },
    setDate(state, action) {
      state.date = action.payload;
    },
    setTime(state, action) {
      state.time = action.payload;
    },
    setLocation(state, action) {
      state.location = action.payload;
    },
    setSeats(state, action) {
      state.seats = action.payload;
    },
    calculateTotal(state, action) {
      const pricePerSeat = action.payload || 50000;
      state.totalPrice = state.seats.length * pricePerSeat;
    },
    resetOrder() {
      return initialState;
    },
  },
});

export const {
  setMovie,
  setDate,
  setTime,
  setLocation,
  setSeats,
  calculateTotal,
  resetOrder,
} = orderSlice.actions;

export default orderSlice.reducer;
