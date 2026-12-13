import React, { useState, useRef, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../store/slices/authSlice';
import { toggleTheme, markNotificationsRead } from '../store/slices/uiSlice';
import {
  Bell,
  Sun,
  Moon,
  Menu,
  ChevronDown,
  User,
  Settings,
  Download,
  LogOut,
  CheckCircle2
} from 'lucide-react';

export default function Header({ onOpenMobile, title = "Dashboard", subtitle = "Career Assessment" }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);
  const { theme, notifications } = useSelector((state) => state.ui);
  const { aptitude, technical } = useSelector((state) => state.assessment);
  const { targetCareer } = useSelector((state) => state.career);

  const [profileOpen, setProfileOpen] = useState(false);
  const [notifyOpen, setNotifyOpen] = useState(false);
  const profileRef = useRef(null);
  const notifyRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(e) {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
      if (notifyRef.current && !notifyRef.current.contains(e.target)) {
        setNotifyOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleExportData = () => {
    const data = {
      profile: user,
      aptitudeScore: aptitude.score,
      aptitudeWrongCount: aptitude.wrongQuestions.length,
      technicalScore: technical.score,
      technicalCourse: technical.courseKey,
      technicalWrongCount: technical.wrongQuestions.length,
      targetCareer: targetCareer,
      exportedAt: new Date().toISOString()
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `FuturePath_${user?.name?.replace(/\s+/g, '_') || 'Student'}_Data.json`;
    link.click();
    URL.revokeObjectURL(url);
    setProfileOpen(false);
  };

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  const userInitial = (user?.name || "Student").charAt(0).toUpperCase();

  return (
    <header className="app-header">
      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
        <button
          onClick={onOpenMobile}
          className="icon-btn"
          style={{ display: 'none' }}
          id="mobileSidebarToggle"
          aria-label="Open navigation menu"
        >
          <Menu size={20} />
        </button>

        <div className="header-left">
          <p className="header-sub">{subtitle}</p>
          <h1>{title}</h1>
        </div>
      </div>

      <div className="header-actions">
        {/* Theme Toggle */}
        <button
          onClick={() => dispatch(toggleTheme())}
          className="icon-btn"
          title={`Switch to ${theme === 'light' ? 'Dark' : 'Light'} Mode`}
        >
          {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
        </button>

        {/* Notifications */}
        <div style={{ position: 'relative' }} ref={notifyRef}>
          <button
            onClick={() => {
              setNotifyOpen(!notifyOpen);
              dispatch(markNotificationsRead());
            }}
            className="icon-btn"
            title="Notifications"
          >
            <Bell size={18} />
            {notifications.some(n => !n.read) && <span className="dot" />}
          </button>

          {notifyOpen && (
            <div className="dropdown-menu" style={{ width: 280, right: 0 }}>
              <div style={{ padding: '8px 10px', fontWeight: 700, fontSize: '0.85rem', color: 'var(--text-heading)' }}>
                Notifications
              </div>
              <div className="dropdown-divider" />
              {notifications.map((n) => (
                <div
                  key={n.id}
                  style={{
                    padding: '8px 10px',
                    fontSize: '0.8rem',
                    borderBottom: '1px solid var(--border-light)',
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: 8
                  }}
                >
                  <CheckCircle2 size={16} color="var(--color-success)" style={{ flexShrink: 0, marginTop: 2 }} />
                  <div>
                    <p style={{ margin: 0, color: 'var(--text-primary)' }}>{n.text}</p>
                    <small style={{ color: 'var(--text-muted)' }}>{n.time}</small>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Profile Avatar Pill & Dropdown */}
        <div className="profile-dropdown-container" ref={profileRef}>
          <div className="profile-pill" onClick={() => setProfileOpen(!profileOpen)}>
            <div className="avatar-circle">{userInitial}</div>
            <div className="profile-pill-info">
              <strong>{user?.name || "Student"}</strong>
              <small>{user?.course || "CSE"}</small>
            </div>
            <ChevronDown size={14} color="var(--text-muted)" />
          </div>

          {profileOpen && (
            <div className="dropdown-menu">
              <Link to="/profile" className="dropdown-item" onClick={() => setProfileOpen(false)}>
                <User size={16} /> My Profile
              </Link>
              <Link to="/settings" className="dropdown-item" onClick={() => setProfileOpen(false)}>
                <Settings size={16} /> Settings
              </Link>
              <button className="dropdown-item" onClick={handleExportData}>
                <Download size={16} /> Export My Data
              </button>
              <div className="dropdown-divider" />
              <button
                className="dropdown-item"
                onClick={handleLogout}
                style={{ color: 'var(--color-danger)' }}
              >
                <LogOut size={16} /> Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
