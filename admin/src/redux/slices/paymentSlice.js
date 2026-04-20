import { createSlice } from '@reduxjs/toolkit';

const paymentSlice = createSlice({
  name: 'payment',
  initialState: {
    payments: [],
    loading: false,
  },
  reducers: {
    setPayments: (state, action) => {
      state.payments = action.payload;
    },
  },
});

export const { setPayments } = paymentSlice.actions;
export default paymentSlice.reducer;
