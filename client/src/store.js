import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import certificateReducer from './slices/certificateSlice';

const store = configureStore({
  reducer: {
    auth: authReducer,
    certificates: certificateReducer
  }
});

export default store;
