import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

// Layout & Route Protection
import AppLayout from './components/AppLayout';
import ProtectedRoute from './components/ProtectedRoute';

// Pages
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import DashboardPage from './pages/DashboardPage';
import ProfilePage from './pages/ProfilePage';
import AssessmentsPage from './pages/AssessmentsPage';
import AptitudeTestPage from './pages/AptitudeTestPage';
import AptitudeResultPage from './pages/AptitudeResultPage';
import TechnicalTestPage from './pages/TechnicalTestPage';
import TechnicalResultPage from './pages/TechnicalResultPage';
import CoursesPage from './pages/CoursesPage';
import CareerRecommendationsPage from './pages/CareerRecommendationsPage';
import SkillGapPage from './pages/SkillGapPage';
import RoadmapPage from './pages/RoadmapPage';
import InternshipsPage from './pages/InternshipsPage';
import JobsPage from './pages/JobsPage';
import ResumeBuilderPage from './pages/ResumeBuilderPage';
import AchievementsPage from './pages/AchievementsPage';
import SettingsPage from './pages/SettingsPage';
import CareerRealityCheckerPage from './pages/CareerRealityCheckerPage';
import GitHubAnalyzerPage from './pages/GitHubAnalyzerPage';
import CareerWhatIfSimulatorPage from './pages/CareerWhatIfSimulatorPage';
import PersonalWeaknessDetectorPage from './pages/PersonalWeaknessDetectorPage';
import CompanyPlacementPrepPage from './pages/CompanyPlacementPrepPage';
import StudyPlannerPage from './pages/StudyPlannerPage';
import MockInterviewPage from './pages/MockInterviewPage';
import StartInterviewPage from './pages/StartInterviewPage';
import InterviewRoomPage from './pages/InterviewRoomPage';
import PlacementsPage from './pages/PlacementsPage';
import PlacementTrackerPage from './pages/PlacementTrackerPage';

export default function App() {
  const { theme } = useSelector((state) => state.ui);

  // Sync theme with body class
  useEffect(() => {
    if (theme === 'dark') {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  }, [theme]);

  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />

        {/* Protected Dashboard & App Routes */}
        <Route
          element={
            <ProtectedRoute>
              <AppLayout />
            </ProtectedRoute>
          }
        >
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/assessments" element={<AssessmentsPage />} />
          <Route path="/assessments/aptitude" element={<AptitudeTestPage />} />
          <Route path="/assessments/aptitude/result" element={<AptitudeResultPage />} />
          <Route path="/assessments/technical" element={<TechnicalTestPage />} />
          <Route path="/assessments/technical/result" element={<TechnicalResultPage />} />
          <Route path="/courses" element={<CoursesPage />} />
          <Route path="/study-planner" element={<StudyPlannerPage />} />
          <Route path="/career-recommendations" element={<CareerRecommendationsPage />} />
          <Route path="/career-reality-checker" element={<CareerRealityCheckerPage />} />
          <Route path="/what-if-simulator" element={<CareerWhatIfSimulatorPage />} />
          <Route path="/weakness-detector" element={<PersonalWeaknessDetectorPage />} />
          <Route path="/github-analyzer" element={<GitHubAnalyzerPage />} />
          <Route path="/company-prep" element={<CompanyPlacementPrepPage />} />
          <Route path="/skill-gap" element={<SkillGapPage />} />
          <Route path="/roadmap" element={<RoadmapPage />} />
          <Route path="/internships" element={<InternshipsPage />} />
          <Route path="/jobs" element={<JobsPage />} />
          <Route path="/placements" element={<PlacementsPage />} />
          <Route path="/placement-tracker" element={<PlacementTrackerPage />} />
          <Route path="/resume-builder" element={<ResumeBuilderPage />} />
          <Route path="/mock-interview" element={<MockInterviewPage />} />
          <Route path="/mock-interview/room" element={<InterviewRoomPage />} />
          <Route path="/mock-interview/start" element={<StartInterviewPage />} />
          <Route path="/achievements" element={<AchievementsPage />} />
          <Route path="/settings" element={<SettingsPage />} />
        </Route>

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
