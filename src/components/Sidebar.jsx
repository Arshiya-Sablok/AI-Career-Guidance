import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../store/slices/authSlice';
import {
  Home,
  User,
  GraduationCap,
  ClipboardCheck,
  Target,
  BarChart3,
  Map,
  BookOpen,
  Briefcase,
  Search,
  FileText,
  Award,
  Settings,
  LogOut,
  X,
  Compass,
  Sparkles,
  Brain,
  Building2,
  Code2,
  CalendarCheck,
  MessageSquare,
  ClipboardList
} from 'lucide-react';

export default function Sidebar({ mobileOpen, onCloseMobile }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <aside className={`app-sidebar ${mobileOpen ? 'open' : ''}`}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
        <NavLink to="/dashboard" className="sidebar-logo" onClick={onCloseMobile}>
          <span className="brand-logo-icon">✦</span>
          FuturePath
        </NavLink>
        {mobileOpen && (
          <button onClick={onCloseMobile} style={{ color: '#ede9fe', padding: 6 }}>
            <X size={20} />
          </button>
        )}
      </div>

      {/* MAIN */}
      <div className="sidebar-section">
        <p className="sidebar-section-title">MAIN</p>
        <NavLink
          to="/dashboard"
          className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
          onClick={onCloseMobile}
        >
          <Home size={18} />
          Dashboard
        </NavLink>
        <NavLink
          to="/profile"
          className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
          onClick={onCloseMobile}
        >
          <User size={18} />
          My Profile
        </NavLink>
        <NavLink
          to="/courses"
          className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
          onClick={onCloseMobile}
        >
          <GraduationCap size={18} />
          My Course & Studies
        </NavLink>
        <NavLink
          to="/study-planner"
          className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
          onClick={onCloseMobile}
        >
          <CalendarCheck size={18} />
          Study Planner
        </NavLink>
      </div>

      {/* CAREER */}
      <div className="sidebar-section">
        <p className="sidebar-section-title">CAREER & ASSESSMENT</p>
        <NavLink
          to="/assessments"
          className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
          onClick={onCloseMobile}
        >
          <ClipboardCheck size={18} />
          Assessments Hub
        </NavLink>
        <NavLink
          to="/weakness-detector"
          className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
          onClick={onCloseMobile}
        >
          <Brain size={18} />
          Weakness Detector
        </NavLink>
        <NavLink
          to="/career-recommendations"
          className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
          onClick={onCloseMobile}
        >
          <Target size={18} />
          Career Recommendations
        </NavLink>
        <NavLink
          to="/career-reality-checker"
          className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
          onClick={onCloseMobile}
        >
          <Compass size={18} />
          Career Reality Checker
        </NavLink>
        <NavLink
          to="/what-if-simulator"
          className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
          onClick={onCloseMobile}
        >
          <Sparkles size={18} />
          What-If Simulator
        </NavLink>
        <NavLink
          to="/skill-gap"
          className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
          onClick={onCloseMobile}
        >
          <BarChart3 size={18} />
          Skill Gap Analysis
        </NavLink>
        <NavLink
          to="/roadmap"
          className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
          onClick={onCloseMobile}
        >
          <Map size={18} />
          Learning Roadmap
        </NavLink>
      </div>

      {/* OPPORTUNITIES */}
      <div className="sidebar-section">
        <p className="sidebar-section-title">OPPORTUNITIES</p>
        <NavLink
          to="/courses"
          className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
          onClick={onCloseMobile}
        >
          <BookOpen size={18} />
          Courses
        </NavLink>
        <NavLink
          to="/internships"
          className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
          onClick={onCloseMobile}
        >
          <Briefcase size={18} />
          Internships
        </NavLink>
        <NavLink
          to="/jobs"
          className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
          onClick={onCloseMobile}
        >
          <Search size={18} />
          Jobs
        </NavLink>
        <NavLink
          to="/placements"
          className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
          onClick={onCloseMobile}
        >
          <Building2 size={18} />
          Placements
        </NavLink>
        <NavLink
          to="/placement-tracker"
          className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
          onClick={onCloseMobile}
        >
          <ClipboardList size={18} />
          Placement Tracker
        </NavLink>
      </div>

      {/* TOOLS & PLACEMENT */}
      <div className="sidebar-section">
        <p className="sidebar-section-title">TOOLS & PLACEMENT</p>
        <NavLink
          to="/company-prep"
          className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
          onClick={onCloseMobile}
        >
          <Building2 size={18} />
          Company Placement Prep
        </NavLink>
        <NavLink
          to="/github-analyzer"
          className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
          onClick={onCloseMobile}
        >
          <Code2 size={18} />
          GitHub Project Analyzer
        </NavLink>
        <NavLink
          to="/resume-builder"
          className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
          onClick={onCloseMobile}
        >
          <FileText size={18} />
          Resume Builder
        </NavLink>
        <NavLink
          to="/mock-interview"
          className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
          onClick={onCloseMobile}
        >
          <MessageSquare size={18} />
          AI Mock Interview
        </NavLink>
        <NavLink
          to="/achievements"
          className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
          onClick={onCloseMobile}
        >
          <Award size={18} />
          Achievements
        </NavLink>
      </div>

      {/* BOTTOM */}
      <div className="sidebar-bottom">
        <NavLink
          to="/settings"
          className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
          onClick={onCloseMobile}
        >
          <Settings size={18} />
          Settings
        </NavLink>
        <button
          onClick={handleLogout}
          className="sidebar-link"
          style={{ width: '100%', border: 'none', cursor: 'pointer', textAlign: 'left', marginTop: 4 }}
        >
          <LogOut size={18} color="#e78878" />
          <span style={{ color: '#e78878' }}>Logout</span>
        </button>
      </div>
    </aside>
  );
}
