import { createSlice } from '@reduxjs/toolkit';

const gymSlice = createSlice({
  name: 'gym',
  initialState: {
    gyms: [],
    currentGym: null,
    loading: false,
  },
  reducers: {
    setGyms: (state, action) => {
      state.gyms = action.payload;
    },
    setCurrentGym: (state, action) => {
      state.currentGym = action.payload;
    },
  },
});

export const { setGyms, setCurrentGym } = gymSlice.actions;
export default gymSlice.reducer;
