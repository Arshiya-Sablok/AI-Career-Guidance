import React, { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';

export default function AppLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const getHeaderInfo = (pathname) => {
    if (pathname.includes('/assessments/aptitude/result')) {
      return { title: 'Aptitude Results', subtitle: 'ASSESSMENT REPORT' };
    }
    if (pathname.includes('/assessments/technical/result')) {
      return { title: 'Technical Results', subtitle: 'ASSESSMENT REPORT' };
    }
    if (pathname.includes('/assessments/aptitude')) {
      return { title: 'Aptitude Test', subtitle: 'LIVE ASSESSMENT' };
    }
    if (pathname.includes('/assessments/technical')) {
      return { title: 'Technical Test', subtitle: 'LIVE ASSESSMENT' };
    }
    if (pathname.includes('/assessments')) {
      return { title: 'Skill Assessments', subtitle: 'DISCOVER YOUR STRENGTHS' };
    }
    if (pathname.includes('/profile')) {
      return { title: 'My Profile', subtitle: 'ACCOUNT & ACADEMICS' };
    }
    if (pathname.includes('/study-planner')) {
      return { title: 'Study Planner', subtitle: 'PLAN YOUR LEARNING' };
    }
    if (pathname.includes('/courses')) {
      return { title: 'Recommended Courses', subtitle: 'LEARNING & SKILLS' };
    }
    if (pathname.includes('/career-recommendations')) {
      return { title: 'Career Guidance', subtitle: 'AI RECOMMENDATIONS' };
    }
    if (pathname.includes('/career-reality-checker')) {
      return { title: 'Career Reality Checker', subtitle: 'WHAT CAREERS ACTUALLY REQUIRE' };
    }
    if (pathname.includes('/what-if-simulator')) {
      return { title: 'Career What-If Simulator', subtitle: 'EXPLORE SKILL TRAJECTORIES' };
    }
    if (pathname.includes('/weakness-detector')) {
      return { title: 'Personal Weakness Detector', subtitle: 'TOPIC-LEVEL MASTERY ANALYSIS' };
    }
    if (pathname.includes('/github-analyzer')) {
      return { title: 'GitHub Project Analyzer', subtitle: 'PORTFOLIO & CODE AUDIT' };
    }
    if (pathname.includes('/company-prep')) {
      return { title: 'Company Placement Prep', subtitle: 'TARGETED RECRUITMENT TRAINING' };
    }
    if (pathname.includes('/skill-gap')) {
      return { title: 'Skill Gap Analysis', subtitle: 'INDUSTRY READINESS' };
    }
    if (pathname.includes('/roadmap')) {
      return { title: 'Learning Roadmap', subtitle: 'STEP-BY-STEP PATH' };
    }
    if (pathname.includes('/internships')) {
      return { title: 'Student Internships', subtitle: 'CAREER OPPORTUNITIES' };
    }
    if (pathname.includes('/jobs')) {
      return { title: 'Fresher & Graduate Jobs', subtitle: 'JOB OPPORTUNITIES' };
    }
    if (pathname.includes('/placements')) {
      return { title: 'Placements', subtitle: 'CAMPUS & OFF-CAMPUS DRIVES' };
    }
    if (pathname.includes('/placement-tracker')) {
      return { title: 'Placement & Application Tracker', subtitle: 'APPLICATIONS, REMINDERS & STATS' };
    }
    if (pathname.includes('/mock-interview/start')) {
      return { title: 'Live Mock Interview', subtitle: 'AI INTERVIEW SESSION' };
    }
    if (pathname.includes('/mock-interview/room')) {
      return { title: 'Interview Room', subtitle: 'INTERVIEW BRIEFING' };
    }
    if (pathname.includes('/mock-interview')) {
      return { title: 'AI Mock Interview', subtitle: 'INTERVIEW PRACTICE' };
    }
    if (pathname.includes('/resume-builder')) {
      return { title: 'Resume Builder', subtitle: 'CAREER TOOLS' };
    }
    if (pathname.includes('/achievements')) {
      return { title: 'Badges & Milestones', subtitle: 'YOUR ACHIEVEMENTS' };
    }
    if (pathname.includes('/settings')) {
      return { title: 'Settings', subtitle: 'ACCOUNT PREFERENCES' };
    }
    return { title: 'Dashboard', subtitle: 'CAREER ASSESSMENT' };
  };

  const { title, subtitle } = getHeaderInfo(location.pathname);

  return (
    <div className="app-layout">
      <Sidebar mobileOpen={mobileOpen} onCloseMobile={() => setMobileOpen(false)} />
      <div className="app-main">
        <Header
          onOpenMobile={() => setMobileOpen(true)}
          title={title}
          subtitle={subtitle}
        />
        <main className="app-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
