import { createSlice } from '@reduxjs/toolkit';
import { resetAllUserData } from '../actions.js';
import { initialCourses } from '../../data/coursesData.js';
import { careerProfiles } from '../../data/careerData.js';
import { initialInternships, initialJobs } from '../../data/jobsData.js';

const getSavedTargetCareer = () => {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      return localStorage.getItem("targetCareer") || "AI / ML Engineer";
    }
  } catch (e) {}
  return "AI / ML Engineer";
};

const savedTargetCareer = getSavedTargetCareer();

const initialProfile = careerProfiles[savedTargetCareer] || careerProfiles["AI / ML Engineer"];

const initialState = {
  targetCareer: savedTargetCareer,
  careerDetails: initialProfile,
  roadmapMilestones: initialProfile.roadmapSteps,
  courses: initialCourses,
  internships: initialInternships,
  jobs: initialJobs,
  readinessPercentage: initialProfile.readinessBase || 78
};

export const careerSlice = createSlice({
  name: 'career',
  initialState,
  reducers: {
    setTargetCareer: (state, action) => {
      const careerTitle = action.payload;
      state.targetCareer = careerTitle;
      const profile = careerProfiles[careerTitle] || careerProfiles["AI / ML Engineer"];
      state.careerDetails = profile;
      state.roadmapMilestones = profile.roadmapSteps;
      state.readinessPercentage = profile.readinessBase;
      localStorage.setItem("targetCareer", careerTitle);
    },
    toggleRoadmapStep: (state, action) => {
      const stepId = action.payload;
      const step = state.roadmapMilestones.find(s => s.id === stepId);
      if (step) {
        step.completed = !step.completed;
      }
      // Recalculate readiness
      const total = state.roadmapMilestones.length;
      const done = state.roadmapMilestones.filter(s => s.completed).length;
      const bonus = Math.round((done / (total || 1)) * 20);
      state.readinessPercentage = Math.min(100, (state.careerDetails?.readinessBase || 70) + bonus - 10);
      try {
        localStorage.setItem("roadmapProgress", JSON.stringify(state.roadmapMilestones));
      } catch (e) {}
    },
    toggleCourseEnrollment: (state, action) => {
      const courseId = action.payload;
      const course = state.courses.find(c => c.id === courseId);
      if (course) {
        course.enrolled = !course.enrolled;
        if (course.enrolled && course.progress === 0) {
          course.progress = 10;
        }
      }
    },
    applyInternship: (state, action) => {
      const id = action.payload;
      const item = state.internships.find(i => i.id === id);
      if (item) {
        item.applied = !item.applied;
      }
    },
    applyJob: (state, action) => {
      const id = action.payload;
      const item = state.jobs.find(j => j.id === id);
      if (item) {
        item.applied = !item.applied;
      }
    }
  },
  extraReducers: (builder) => {
    builder.addCase(resetAllUserData, (state) => {
      if (typeof window !== 'undefined' && window.localStorage) {
        localStorage.removeItem("targetCareer");
        localStorage.removeItem("roadmapProgress");
      }
      const defaultProf = careerProfiles["AI / ML Engineer"];
      state.targetCareer = "AI / ML Engineer";
      state.careerDetails = defaultProf;
      state.roadmapMilestones = (defaultProf.roadmapSteps || []).map((s) => ({ ...s, completed: false }));
      state.readinessPercentage = defaultProf.readinessBase || 70;
      state.courses = initialCourses.map((c) => ({ ...c, enrolled: false, progress: 0 }));
      state.internships = initialInternships.map((i) => ({ ...i, applied: false }));
      state.jobs = initialJobs.map((j) => ({ ...j, applied: false }));
    });
  }
});

export const {
  setTargetCareer,
  toggleRoadmapStep,
  toggleCourseEnrollment,
  applyInternship,
  applyJob
} = careerSlice.actions;

export default careerSlice.reducer;
