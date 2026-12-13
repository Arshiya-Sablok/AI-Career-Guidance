import { createAction } from '@reduxjs/toolkit';

/**
 * Root cross-slice action to clear and reset all user profile data,
 * assessment scores, roadmap progress, course enrollments,
 * and applied jobs/internships across the entire Redux store and localStorage.
 */
export const resetAllUserData = createAction('app/resetAllUserData');
