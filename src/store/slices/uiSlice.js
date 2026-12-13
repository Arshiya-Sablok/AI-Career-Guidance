import { createSlice } from '@reduxjs/toolkit';
import { resetAllUserData } from '../actions.js';

const getInitialTheme = () => {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      const saved = localStorage.getItem("careerAITheme");
      if (saved === "dark") return "dark";
    }
  } catch (e) {}
  return "light";
};

const initialState = {
  theme: getInitialTheme(),
  sidebarOpen: true,
  notifications: [
    { id: 1, text: "Welcome to FuturePath! Complete your assessments to discover your skill gap.", time: "Just now", read: false },
    { id: 2, text: "New technical assessment available for your enrolled course.", time: "1 hr ago", read: false }
  ]
};

export const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleTheme: (state) => {
      state.theme = state.theme === 'light' ? 'dark' : 'light';
      localStorage.setItem("careerAITheme", state.theme);
      if (state.theme === 'dark') {
        document.body.classList.add("dark-mode");
      } else {
        document.body.classList.remove("dark-mode");
      }
    },
    setTheme: (state, action) => {
      state.theme = action.payload;
      localStorage.setItem("careerAITheme", action.payload);
      if (action.payload === 'dark') {
        document.body.classList.add("dark-mode");
      } else {
        document.body.classList.remove("dark-mode");
      }
    },
    toggleSidebar: (state) => {
      state.sidebarOpen = !state.sidebarOpen;
    },
    markNotificationsRead: (state) => {
      state.notifications.forEach(n => n.read = true);
    }
  },
  extraReducers: (builder) => {
    builder.addCase(resetAllUserData, (state) => {
      state.notifications = [
        {
          id: Date.now(),
          text: "All platform data, test scores, and profile records were reset.",
          time: "Just now",
          read: false
        }
      ];
    });
  }
});

export const { toggleTheme, setTheme, toggleSidebar, markNotificationsRead } = uiSlice.actions;

export default uiSlice.reducer;
