import { configureStore } from '@reduxjs/toolkit';
import authSlice from './slices/authSlice';
import gymSlice from './slices/gymSlice';
import userSlice from './slices/userSlice';
import paymentSlice from './slices/paymentSlice';

const store = configureStore({
  reducer: {
    auth: authSlice,
    gym: gymSlice,
    user: userSlice,
    payment: paymentSlice,
  },
});

export default store;
