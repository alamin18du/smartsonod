import { createSlice } from '@reduxjs/toolkit';

const certificateSlice = createSlice({
  name: 'certificates',
  initialState: {
    certificates: [],
    loading: false,
    error: null
  },
  reducers: {
    setCertificates: (state, action) => {
      state.certificates = action.payload;
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
    }
  }
});

export const { setCertificates, setLoading, setError } = certificateSlice.actions;
export default certificateSlice.reducer;
