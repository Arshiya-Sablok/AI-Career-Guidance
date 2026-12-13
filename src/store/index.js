import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice.js';
import assessmentReducer from './slices/assessmentSlice.js';
import careerReducer from './slices/careerSlice.js';
import placementReducer from './slices/placementSlice.js';
import uiReducer from './slices/uiSlice.js';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    assessment: assessmentReducer,
    career: careerReducer,
    placement: placementReducer,
    ui: uiReducer
  }
});

export { resetAllUserData } from './actions.js';

export default store;
