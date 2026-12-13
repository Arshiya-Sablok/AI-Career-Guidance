import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { toggleTheme } from '../store/slices/uiSlice';
import { logout } from '../store/slices/authSlice';
import { resetAllUserData } from '../store/actions';
import { Download, Moon, Sun, LogOut, Trash2, AlertTriangle, CheckCircle2, ShieldCheck } from 'lucide-react';

export default function SettingsPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);
  const { theme } = useSelector((state) => state.ui);
  const { aptitude, technical } = useSelector((state) => state.assessment);
  const { targetCareer, roadmapMilestones } = useSelector((state) => state.career);

  const [confirmClearOpen, setConfirmClearOpen] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  const handleExportData = () => {
    const data = {
      profile: user,
      aptitudeScore: aptitude.score,
      technicalScore: technical.score,
      technicalCourse: technical.courseKey,
      targetCareer,
      roadmapProgress: roadmapMilestones,
      exportedAt: new Date().toISOString()
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `FuturePath_${user?.name?.replace(/\s+/g, '_') || 'Student'}_Data.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleClearAllData = () => {
    // Dispatch the Redux Toolkit reset action
    dispatch(resetAllUserData());
    setConfirmClearOpen(false);
    setSuccessMessage("All your platform data, scores, and profile records have been completely cleared!");

    setTimeout(() => {
      setSuccessMessage("");
      navigate('/dashboard');
    }, 1800);
  };

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  const avatarInitial = (user?.name || "Student").charAt(0).toUpperCase();

  return (
    <div style={{ maxWidth: 840, margin: '0 auto', paddingBottom: 60 }}>
      <div style={{ marginBottom: 32 }}>
        <span className="card-top-label">ACCOUNT PREFERENCES</span>
        <h2 style={{ fontSize: '2.2rem', color: 'var(--text-heading)', marginBottom: 8 }}>
          Settings
        </h2>
        <p style={{ color: 'var(--text-secondary)' }}>
          Manage your account profile, appearance themes, data privacy, and platform reset.
        </p>
      </div>

      {successMessage && (
        <div style={{
          background: 'var(--color-success-bg)',
          color: 'var(--color-success)',
          padding: '14px 18px',
          borderRadius: 'var(--radius-sm)',
          fontSize: '0.9rem',
          marginBottom: 20,
          fontWeight: 600,
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          border: '1px solid var(--color-success)'
        }}>
          <CheckCircle2 size={20} />
          <span>{successMessage}</span>
        </div>
      )}

      {/* Profile Overview Card */}
      <section className="content-card" style={{ marginBottom: 20 }}>
        <div className="card-top">
          <div>
            <h3>Profile Summary</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Your active account information</p>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 18, margin: '16px 0 20px' }}>
          <div className="avatar-circle" style={{ width: 56, height: 56, fontSize: '1.4rem' }}>
            {avatarInitial}
          </div>
          <div>
            <h4 style={{ fontSize: '1.2rem', color: 'var(--text-heading)' }}>{user?.name || "Student"}</h4>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem' }}>{user?.email || "No email registered"}</p>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14, background: 'var(--bg-primary)', padding: 14, borderRadius: 'var(--radius-sm)' }}>
          <div>
            <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', display: 'block' }}>COLLEGE</span>
            <strong style={{ fontSize: '0.85rem', color: 'var(--text-heading)' }}>{user?.college || "—"}</strong>
          </div>
          <div>
            <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', display: 'block' }}>STREAM</span>
            <strong style={{ fontSize: '0.85rem', color: 'var(--text-heading)' }}>{user?.course || "CSE"}</strong>
          </div>
          <div>
            <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', display: 'block' }}>YEAR</span>
            <strong style={{ fontSize: '0.85rem', color: 'var(--text-heading)' }}>Year {user?.year || "1"}</strong>
          </div>
        </div>
      </section>

      {/* Appearance Card */}
      <section className="content-card" style={{ marginBottom: 20 }}>
        <div className="card-top" style={{ marginBottom: 8 }}>
          <div>
            <h3>Appearance</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Customize how FuturePath looks on your device</p>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 0' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div className="card-icon-bubble" style={{ width: 38, height: 38 }}>
              {theme === 'dark' ? <Moon size={18} /> : <Sun size={18} />}
            </div>
            <div>
              <strong style={{ color: 'var(--text-heading)', fontSize: '0.95rem' }}>Dark Mode</strong>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.82rem', margin: 0 }}>
                Switch between high-contrast dark theme and warm lavender & purple light theme.
              </p>
            </div>
          </div>

          <label className="toggle-switch">
            <input
              type="checkbox"
              checked={theme === 'dark'}
              onChange={() => dispatch(toggleTheme())}
            />
            <span className="slider" />
          </label>
        </div>
      </section>

      {/* Data & Export Card */}
      <section className="content-card" style={{ marginBottom: 20 }}>
        <div className="card-top" style={{ marginBottom: 8 }}>
          <div>
            <h3>Data & Export</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Manage and back up your FuturePath assessment scores</p>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 0' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div className="card-icon-bubble" style={{ width: 38, height: 38 }}>
              <Download size={18} />
            </div>
            <div>
              <strong style={{ color: 'var(--text-heading)', fontSize: '0.95rem' }}>Export Career Data</strong>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.82rem', margin: 0 }}>
                Download your complete profile, assessment scores, and roadmap records in JSON format.
              </p>
            </div>
          </div>

          <button onClick={handleExportData} className="btn btn-secondary">
            <Download size={15} /> Export JSON
          </button>
        </div>
      </section>

      {/* CLEAR ALL DATA SECTION (REDUX TOOLKIT RESET) */}
      <section className="content-card" style={{ marginBottom: 20, borderColor: 'var(--color-danger-bg)' }}>
        <div className="card-top" style={{ marginBottom: 8 }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <h3 style={{ color: 'var(--color-danger)' }}>Clear All Platform Data</h3>
              <span className="badge badge-warning">Redux Toolkit Reset</span>
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
              Reset all scores, test submissions, profile info, and roadmap milestones
            </p>
          </div>
        </div>

        <div style={{ padding: '12px 0' }}>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: 16 }}>
            Clicking this will dispatch a Redux Toolkit <code>resetAllUserData</code> action. It completely wipes:
          </p>
          <ul style={{ fontSize: '0.82rem', color: 'var(--text-muted)', paddingLeft: 20, marginBottom: 18, lineHeight: 1.6 }}>
            <li>Aptitude assessment scores, question timers, and mistake reviews</li>
            <li>Technical assessment scores and course question history</li>
            <li>Target career progress and interactive roadmap milestones</li>
            <li>Enrolled courses and applied internship/job records</li>
            <li>Saved profile details in <code>localStorage</code></li>
          </ul>

          {confirmClearOpen ? (
            <div style={{
              background: 'var(--color-danger-bg)',
              border: '1.5px solid var(--color-danger)',
              borderRadius: 'var(--radius-sm)',
              padding: 16,
              display: 'flex',
              flexDirection: 'column',
              gap: 12
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: 'var(--color-danger)', fontWeight: 700, fontSize: '0.9rem' }}>
                <AlertTriangle size={20} />
                <span>Confirm Permanent Data Deletion</span>
              </div>
              <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--color-danger)' }}>
                Are you sure you want to proceed? All your assessment scores and progress will be permanently lost.
              </p>
              <div style={{ display: 'flex', gap: 10 }}>
                <button
                  onClick={handleClearAllData}
                  className="btn btn-danger"
                  style={{ padding: '8px 16px', fontSize: '0.85rem' }}
                >
                  <Trash2 size={15} /> Yes, Clear All Data
                </button>
                <button
                  onClick={() => setConfirmClearOpen(false)}
                  className="btn btn-secondary"
                  style={{ padding: '8px 16px', fontSize: '0.85rem' }}
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <button
              onClick={() => setConfirmClearOpen(true)}
              className="btn btn-danger"
              style={{ padding: '10px 20px' }}
            >
              <Trash2 size={16} /> Clear All My Data
            </button>
          )}
        </div>
      </section>

      {/* Account Session / Logout Card */}
      <section className="content-card">
        <div className="card-top" style={{ marginBottom: 8 }}>
          <div>
            <h3>Account Session</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Sign out of your active student session</p>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 10 }}>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', margin: 0 }}>
            You can sign back in at any time with your registered college email.
          </p>
          <button onClick={handleLogout} className="btn btn-secondary">
            <LogOut size={16} /> Logout
          </button>
        </div>
      </section>
    </div>
  );
}
