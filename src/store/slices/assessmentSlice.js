import { createSlice } from '@reduxjs/toolkit';
import { resetAllUserData } from '../actions.js';
import { aptitudeQuestionBank } from '../../data/aptitudeQuestions.js';
import { technicalQuestionBanks, getNormalizedCourseKey } from '../../data/technicalQuestions.js';

// Utility to shuffle questions
const shuffle = (array) => {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
};

// Initial values from localStorage
const loadInitialScores = () => {
  let aptScore = null;
  let techScore = null;
  let techCourse = "CSE";
  let aptWrong = [];
  let techWrong = [];
  let aptTotal = 10;
  let techTotal = 10;

  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      aptScore = localStorage.getItem("aptitudeScore");
      techScore = localStorage.getItem("technicalScore");
      techCourse = localStorage.getItem("technicalCourse") || "CSE";
      
      const rawApt = localStorage.getItem("aptitudeWrongQuestions");
      if (rawApt) aptWrong = JSON.parse(rawApt);

      const rawTech = localStorage.getItem("technicalWrongQuestions");
      if (rawTech) techWrong = JSON.parse(rawTech);

      aptTotal = Number(localStorage.getItem("aptitudeTotal")) || 10;
      techTotal = Number(localStorage.getItem("technicalTotal")) || 10;
    }
  } catch (e) {}

  return {
    aptitudeScore: aptScore !== null ? Number(aptScore) : null,
    aptitudeWrongQuestions: aptWrong,
    aptitudeTotal: aptTotal,
    technicalScore: techScore !== null ? Number(techScore) : null,
    technicalCourse: techCourse,
    technicalWrongQuestions: techWrong,
    technicalTotal: techTotal
  };
};

const saved = loadInitialScores();

const initialAptitudeQuestions = shuffle(aptitudeQuestionBank).slice(0, 10);

const initialState = {
  // Aptitude
  aptitude: {
    questions: initialAptitudeQuestions,
    currentIndex: 0,
    userAnswers: new Array(10).fill(null),
    timeLeft: 600, // 10 minutes (600s)
    timerActive: false,
    isCompleted: saved.aptitudeScore !== null,
    score: saved.aptitudeScore,
    wrongQuestions: saved.aptitudeWrongQuestions,
    totalQuestions: 10
  },
  // Technical
  technical: {
    courseKey: saved.technicalCourse,
    questions: [],
    currentIndex: 0,
    userAnswers: new Array(10).fill(null),
    timeLeft: 900, // 15 minutes (900s)
    timerActive: false,
    isCompleted: saved.technicalScore !== null,
    score: saved.technicalScore,
    wrongQuestions: saved.technicalWrongQuestions,
    totalQuestions: 10
  }
};

export const assessmentSlice = createSlice({
  name: 'assessment',
  initialState,
  reducers: {
    // --- Aptitude Reducers ---
    startAptitudeTest: (state) => {
      const selected = shuffle(aptitudeQuestionBank).slice(0, 10);
      state.aptitude.questions = selected;
      state.aptitude.currentIndex = 0;
      state.aptitude.userAnswers = new Array(selected.length).fill(null);
      state.aptitude.timeLeft = 600;
      state.aptitude.timerActive = true;
      state.aptitude.isCompleted = false;
      state.aptitude.totalQuestions = selected.length;
    },
    answerAptitudeQuestion: (state, action) => {
      const { questionIndex, answerIndex } = action.payload;
      state.aptitude.userAnswers[questionIndex] = answerIndex;
    },
    setAptitudeIndex: (state, action) => {
      state.aptitude.currentIndex = action.payload;
    },
    nextAptitudeQuestion: (state) => {
      if (state.aptitude.currentIndex < state.aptitude.questions.length - 1) {
        state.aptitude.currentIndex += 1;
      }
    },
    prevAptitudeQuestion: (state) => {
      if (state.aptitude.currentIndex > 0) {
        state.aptitude.currentIndex -= 1;
      }
    },
    tickAptitudeTimer: (state) => {
      if (state.aptitude.timeLeft > 0 && state.aptitude.timerActive) {
        state.aptitude.timeLeft -= 1;
      }
    },
    finishAptitudeTest: (state) => {
      state.aptitude.timerActive = false;
      const questions = state.aptitude.questions;
      const answers = state.aptitude.userAnswers;
      let correct = 0;
      const wrong = [];

      questions.forEach((q, idx) => {
        const userAns = answers[idx];
        if (userAns === q.answer) {
          correct += 1;
        } else {
          wrong.push({
            question: q.question,
            options: q.options,
            userAnswer: userAns,
            correctAnswer: q.answer,
            explanation: q.explanation,
            category: q.category
          });
        }
      });

      const scorePercent = Math.round((correct / questions.length) * 100);
      state.aptitude.score = scorePercent;
      state.aptitude.wrongQuestions = wrong;
      state.aptitude.isCompleted = true;

      // Sync with localStorage
      localStorage.setItem("aptitudeScore", String(scorePercent));
      localStorage.setItem("aptitudeWrongQuestions", JSON.stringify(wrong));
      localStorage.setItem("aptitudeTotal", String(questions.length));
    },

    // --- Technical Reducers ---
    startTechnicalTest: (state, action) => {
      const rawCourse = action.payload || state.technical.courseKey || "CSE";
      const key = getNormalizedCourseKey(rawCourse);
      const bank = technicalQuestionBanks[key] || technicalQuestionBanks["CSE"] || [];
      const selected = shuffle(bank).slice(0, 10);

      state.technical.courseKey = key;
      state.technical.questions = selected;
      state.technical.currentIndex = 0;
      state.technical.userAnswers = new Array(selected.length).fill(null);
      state.technical.timeLeft = 900;
      state.technical.timerActive = true;
      state.technical.isCompleted = false;
      state.technical.totalQuestions = selected.length;
    },
    answerTechnicalQuestion: (state, action) => {
      const { questionIndex, answerIndex } = action.payload;
      state.technical.userAnswers[questionIndex] = answerIndex;
    },
    setTechnicalIndex: (state, action) => {
      state.technical.currentIndex = action.payload;
    },
    nextTechnicalQuestion: (state) => {
      if (state.technical.currentIndex < state.technical.questions.length - 1) {
        state.technical.currentIndex += 1;
      }
    },
    prevTechnicalQuestion: (state) => {
      if (state.technical.currentIndex > 0) {
        state.technical.currentIndex -= 1;
      }
    },
    tickTechnicalTimer: (state) => {
      if (state.technical.timeLeft > 0 && state.technical.timerActive) {
        state.technical.timeLeft -= 1;
      }
    },
    finishTechnicalTest: (state) => {
      state.technical.timerActive = false;
      const questions = state.technical.questions;
      const answers = state.technical.userAnswers;
      let correct = 0;
      const wrong = [];

      questions.forEach((q, idx) => {
        const userAns = answers[idx];
        if (userAns === q.answer) {
          correct += 1;
        } else {
          wrong.push({
            question: q.question,
            options: q.options,
            userAnswer: userAns,
            correctAnswer: q.answer,
            explanation: q.explanation,
            category: q.category
          });
        }
      });

      const scorePercent = Math.round((correct / (questions.length || 1)) * 100);
      state.technical.score = scorePercent;
      state.technical.wrongQuestions = wrong;
      state.technical.isCompleted = true;

      // Sync with localStorage
      localStorage.setItem("technicalScore", String(scorePercent));
      localStorage.setItem("technicalCourse", state.technical.courseKey);
      localStorage.setItem("technicalWrongQuestions", JSON.stringify(wrong));
      localStorage.setItem("technicalTotal", String(questions.length));
    }
  },
  extraReducers: (builder) => {
    builder.addCase(resetAllUserData, (state) => {
      if (typeof window !== 'undefined' && window.localStorage) {
        localStorage.removeItem("aptitudeScore");
        localStorage.removeItem("aptitudeWrongQuestions");
        localStorage.removeItem("aptitudeTotal");
        localStorage.removeItem("technicalScore");
        localStorage.removeItem("technicalCourse");
        localStorage.removeItem("technicalWrongQuestions");
        localStorage.removeItem("technicalTotal");
      }
      state.aptitude.score = null;
      state.aptitude.wrongQuestions = [];
      state.aptitude.userAnswers = new Array(10).fill(null);
      state.aptitude.isCompleted = false;
      state.aptitude.timeLeft = 600;
      state.aptitude.currentIndex = 0;
      state.aptitude.timerActive = false;

      state.technical.score = null;
      state.technical.wrongQuestions = [];
      state.technical.userAnswers = new Array(10).fill(null);
      state.technical.isCompleted = false;
      state.technical.timeLeft = 900;
      state.technical.currentIndex = 0;
      state.technical.timerActive = false;
    });
  }
});

export const {
  startAptitudeTest,
  answerAptitudeQuestion,
  setAptitudeIndex,
  nextAptitudeQuestion,
  prevAptitudeQuestion,
  tickAptitudeTimer,
  finishAptitudeTest,
  startTechnicalTest,
  answerTechnicalQuestion,
  setTechnicalIndex,
  nextTechnicalQuestion,
  prevTechnicalQuestion,
  tickTechnicalTimer,
  finishTechnicalTest
} = assessmentSlice.actions;

export default assessmentSlice.reducer;
