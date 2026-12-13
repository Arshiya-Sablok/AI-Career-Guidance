import { createSlice } from '@reduxjs/toolkit';
import { resetAllUserData } from '../actions.js';

// Default initial student user if none exists in localStorage
const defaultUser = {
  name: "Arshiya Sablok",
  email: "arshiya3226.beai25@chitkara.edu.in",
  phone: "9876543210",
  age: 21,
  college: "Chitkara University",
  course: "AIML",
  degree: "B.Tech CSE AI & ML",
  year: "3",
  semester: "5",
  careerGoal: "AI / ML Engineer",
  skills: ["Python", "Machine Learning", "Data Structures", "SQL"]
};

const loadInitialUser = () => {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      const saved = localStorage.getItem("careerAIUser");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed?.email === "suhani2563.beai25@chitkara.edu.in" && parsed?.name === "Suhani Sharma") {
          const updated = { ...parsed, name: defaultUser.name, email: defaultUser.email };
          localStorage.setItem("careerAIUser", JSON.stringify(updated));
          return updated;
        }
        return parsed;
      }
    }
  } catch (e) {
    console.error("Failed to parse careerAIUser from localStorage", e);
  }
  return defaultUser;
};

const loadInitialAuth = () => {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      const loggedIn = localStorage.getItem("careerAILoggedIn");
      if (loggedIn !== null) {
        return loggedIn === "true";
      }
    }
    return true;
  } catch (e) {
    return true;
  }
};

const initialState = {
  user: loadInitialUser(),
  isAuthenticated: loadInitialAuth(),
  loading: false,
  error: null,
  successMessage: null
};

export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    login: (state, action) => {
      const { email, password } = action.payload;
      // In demo mode or matching user
      if (email) {
        state.isAuthenticated = true;
        state.error = null;
        state.successMessage = "Login successful!";
        // If current state user email differs, update or keep current profile
        if (state.user && state.user.email !== email) {
          state.user.email = email;
        }
        localStorage.setItem("careerAILoggedIn", "true");
        localStorage.setItem("careerAIUser", JSON.stringify(state.user));
      }
    },
    signup: (state, action) => {
      const newUser = {
        name: action.payload.name || "Student",
        email: action.payload.email,
        phone: action.payload.phone || "",
        age: action.payload.age || "",
        college: action.payload.college || "Engineering College",
        course: action.payload.course || "CSE",
        degree: action.payload.degree || "B.Tech Computer Science Engineering",
        year: action.payload.year || "1",
        semester: action.payload.semester || "1",
        careerGoal: action.payload.careerGoal || "Full Stack Software Engineer",
        skills: action.payload.skills || ["Programming", "Problem Solving"]
      };
      state.user = newUser;
      state.isAuthenticated = true;
      state.error = null;
      state.successMessage = "Account created successfully!";
      localStorage.setItem("careerAIUser", JSON.stringify(newUser));
      localStorage.setItem("careerAILoggedIn", "true");
      localStorage.setItem("studentCourse", newUser.course);
    },
    updateProfile: (state, action) => {
      state.user = {
        ...state.user,
        ...action.payload
      };
      localStorage.setItem("careerAIUser", JSON.stringify(state.user));
      if (action.payload.course) {
        localStorage.setItem("studentCourse", action.payload.course);
        localStorage.setItem("course", action.payload.course);
      }
      state.successMessage = "Profile updated successfully!";
    },
    logout: (state) => {
      state.isAuthenticated = false;
      state.successMessage = null;
      state.error = null;
      localStorage.setItem("careerAILoggedIn", "false");
    },
    clearMessages: (state) => {
      state.error = null;
      state.successMessage = null;
    }
  },
  extraReducers: (builder) => {
    builder.addCase(resetAllUserData, (state) => {
      if (typeof window !== 'undefined' && window.localStorage) {
        localStorage.removeItem("careerAIUser");
        localStorage.removeItem("careerAILoggedIn");
        localStorage.removeItem("studentName");
        localStorage.removeItem("studentEmail");
        localStorage.removeItem("studentCollege");
        localStorage.removeItem("studentDegree");
        localStorage.removeItem("studentYear");
        localStorage.removeItem("studentCourse");
        localStorage.removeItem("careerGoal");
        localStorage.removeItem("studentSkills");
        localStorage.removeItem("course");
      }
      state.user = {
        name: "Student",
        email: "",
        phone: "",
        age: "",
        college: "",
        course: "CSE",
        degree: "B.Tech Computer Science Engineering",
        year: "1",
        semester: "1",
        careerGoal: "Full Stack Software Engineer",
        skills: []
      };
      state.isAuthenticated = false;
      state.error = null;
      state.successMessage = "All user data has been cleared.";
    });
  }
});

export const { login, signup, updateProfile, logout, clearMessages } = authSlice.actions;

export default authSlice.reducer;
