import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { updateProfile, logout } from '../store/slices/authSlice';
import { startTechnicalTest } from '../store/slices/assessmentSlice';
import { User, GraduationCap, Settings, LogOut, Check, Plus, X, Sparkles } from 'lucide-react';

export default function ProfilePage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);

  const [isEditing, setIsEditing] = useState(false);
  const [newSkill, setNewSkill] = useState("");
  const [formData, setFormData] = useState({
    name: user?.name || "Student",
    email: user?.email || "",
    phone: user?.phone || "",
    age: user?.age || "",
    college: user?.college || "",
    course: user?.course || "CSE",
    year: user?.year || "1",
    semester: user?.semester || "1",
    careerGoal: user?.careerGoal || "AI / ML Engineer",
    skills: user?.skills || ["Python", "Algorithms", "Problem Solving"]
  });

  const [savedSuccess, setSavedSuccess] = useState(false);

  const degreeNames = {
    CSE: "B.Tech Computer Science Engineering",
    AIML: "B.Tech CSE AI & ML",
    DS: "B.Tech AI & Data Science",
    IT: "B.Tech Information Technology",
    ECE: "B.Tech Electronics & Communication",
    EEE: "B.Tech Electrical Engineering",
    MECHANICAL: "B.Tech Mechanical Engineering",
    CIVIL: "B.Tech Civil Engineering"
  };

  const handleSave = (e) => {
    e.preventDefault();
    const updated = {
      ...formData,
      degree: degreeNames[formData.course] || formData.course
    };
    dispatch(updateProfile(updated));
    // If course changed, reset or re-init technical test with the new course
    dispatch(startTechnicalTest(formData.course));

    setIsEditing(false);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  const handleAddSkill = () => {
    if (newSkill.trim() && !formData.skills.includes(newSkill.trim())) {
      setFormData({
        ...formData,
        skills: [...formData.skills, newSkill.trim()]
      });
      setNewSkill("");
    }
  };

  const handleRemoveSkill = (skillToRemove) => {
    setFormData({
      ...formData,
      skills: formData.skills.filter((s) => s !== skillToRemove)
    });
  };

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  const avatarInitial = (user?.name || "Student").charAt(0).toUpperCase();

  return (
    <div style={{ maxWidth: 900, margin: '0 auto', paddingBottom: 60 }}>
      {savedSuccess && (
        <div style={{
          background: 'var(--color-success-bg)',
          color: 'var(--color-success)',
          padding: '12px 18px',
          borderRadius: 'var(--radius-sm)',
          fontSize: '0.9rem',
          marginBottom: 20,
          fontWeight: 600,
          display: 'flex',
          alignItems: 'center',
          gap: 8
        }}>
          <Check size={18} /> Profile details saved successfully!
        </div>
      )}

      {/* Profile Hero Header */}
      <div className="content-card" style={{ display: 'flex', alignItems: 'center', gap: 24, padding: 32, marginBottom: 24 }}>
        <div
          className="avatar-circle"
          style={{ width: 80, height: 80, fontSize: '2.2rem', flexShrink: 0 }}
        >
          {avatarInitial}
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 4 }}>
            <h2 style={{ fontSize: '1.8rem', color: 'var(--text-heading)' }}>
              {user?.name || "Student"}
            </h2>
            <span className="badge badge-primary">Student</span>
          </div>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginBottom: 6 }}>
            {user?.email || "student@email.com"}
          </p>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
            {user?.college || "College"} • {user?.degree || "Engineering"}
          </p>
        </div>

        <button
          onClick={() => setIsEditing(!isEditing)}
          className={`btn ${isEditing ? 'btn-secondary' : 'btn-primary'}`}
          style={{ alignSelf: 'flex-start' }}
        >
          {isEditing ? "Cancel" : "Edit Profile"}
        </button>
      </div>

      {isEditing ? (
        <form onSubmit={handleSave} className="content-card" style={{ padding: 32, marginBottom: 24 }}>
          <span className="card-top-label">EDIT PROFILE</span>
          <h3 style={{ marginBottom: 24 }}>Update Academic & Personal Information</h3>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            <div className="form-group">
              <label>Full Name</label>
              <input
                type="text"
                className="form-input"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </div>

            <div className="form-group">
              <label>College / University</label>
              <input
                type="text"
                className="form-input"
                value={formData.college}
                onChange={(e) => setFormData({ ...formData, college: e.target.value })}
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16 }}>
            <div className="form-group">
              <label>Degree Stream</label>
              <select
                className="form-input"
                value={formData.course}
                onChange={(e) => setFormData({ ...formData, course: e.target.value })}
              >
                <option value="CSE">Computer Science (CSE)</option>
                <option value="AIML">AI & Machine Learning (AIML)</option>
                <option value="DS">Data Science (DS)</option>
                <option value="IT">Information Technology (IT)</option>
                <option value="ECE">Electronics & Communication (ECE)</option>
                <option value="EEE">Electrical & Electronics (EEE)</option>
                <option value="MECHANICAL">Mechanical Engineering</option>
                <option value="CIVIL">Civil Engineering</option>
              </select>
            </div>

            <div className="form-group">
              <label>Year</label>
              <select
                className="form-input"
                value={formData.year}
                onChange={(e) => setFormData({ ...formData, year: e.target.value })}
              >
                <option value="1">1st Year</option>
                <option value="2">2nd Year</option>
                <option value="3">3rd Year</option>
                <option value="4">4th Year</option>
              </select>
            </div>

            <div className="form-group">
              <label>Semester</label>
              <select
                className="form-input"
                value={formData.semester}
                onChange={(e) => setFormData({ ...formData, semester: e.target.value })}
              >
                {[1, 2, 3, 4, 5, 6, 7, 8].map((s) => (
                  <option key={s} value={String(s)}>Semester {s}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-group">
            <label>Target Career Goal</label>
            <input
              type="text"
              className="form-input"
              value={formData.careerGoal}
              onChange={(e) => setFormData({ ...formData, careerGoal: e.target.value })}
              placeholder="e.g. AI / ML Engineer"
            />
          </div>

          {/* Skills Management */}
          <div className="form-group">
            <label>Skills & Competencies</label>
            <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
              <input
                type="text"
                className="form-input"
                placeholder="Add a skill (e.g. PyTorch, React, SQL)"
                value={newSkill}
                onChange={(e) => setNewSkill(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); handleAddSkill(); } }}
              />
              <button type="button" onClick={handleAddSkill} className="btn btn-secondary">
                <Plus size={16} /> Add
              </button>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {formData.skills.map((skill, index) => (
                <span
                  key={index}
                  style={{
                    background: 'var(--bg-pill)',
                    color: 'var(--text-heading)',
                    padding: '6px 12px',
                    borderRadius: 'var(--radius-full)',
                    fontSize: '0.82rem',
                    fontWeight: 600,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6
                  }}
                >
                  {skill}
                  <X
                    size={14}
                    style={{ cursor: 'pointer' }}
                    onClick={() => handleRemoveSkill(skill)}
                  />
                </span>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 12, marginTop: 24 }}>
            <button type="button" onClick={() => setIsEditing(false)} className="btn btn-secondary">
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" style={{ padding: '10px 24px' }}>
              Save Profile Changes <Check size={16} />
            </button>
          </div>
        </form>
      ) : (
        /* Read-only Profile Cards Grid */
        <div className="card-grid-2">
          {/* Personal Information */}
          <div className="content-card">
            <span className="card-top-label">PERSONAL INFORMATION</span>
            <h3 style={{ marginBottom: 18 }}>Basic Details</h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-light)', paddingBottom: 8 }}>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Full Name</span>
                <strong style={{ color: 'var(--text-heading)', fontSize: '0.9rem' }}>{user?.name || "—"}</strong>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-light)', paddingBottom: 8 }}>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Email</span>
                <strong style={{ color: 'var(--text-heading)', fontSize: '0.9rem' }}>{user?.email || "—"}</strong>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-light)', paddingBottom: 8 }}>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Phone</span>
                <strong style={{ color: 'var(--text-heading)', fontSize: '0.9rem' }}>{user?.phone || "—"}</strong>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-light)', paddingBottom: 8 }}>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Age</span>
                <strong style={{ color: 'var(--text-heading)', fontSize: '0.9rem' }}>{user?.age || "—"} yrs</strong>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>College</span>
                <strong style={{ color: 'var(--text-heading)', fontSize: '0.9rem' }}>{user?.college || "—"}</strong>
              </div>
            </div>
          </div>

          {/* Academic Information */}
          <div className="content-card">
            <span className="card-top-label">EDUCATION</span>
            <h3 style={{ marginBottom: 18 }}>Academic Details</h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-light)', paddingBottom: 8 }}>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Degree / Course</span>
                <strong style={{ color: 'var(--text-heading)', fontSize: '0.9rem' }}>
                  {degreeNames[user?.course] || user?.degree || user?.course || "CSE"}
                </strong>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-light)', paddingBottom: 8 }}>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Specialization Code</span>
                <strong style={{ color: 'var(--text-heading)', fontSize: '0.9rem' }}>{user?.course || "CSE"}</strong>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-light)', paddingBottom: 8 }}>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Year</span>
                <strong style={{ color: 'var(--text-heading)', fontSize: '0.9rem' }}>Year {user?.year || "1"}</strong>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-light)', paddingBottom: 8 }}>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Semester</span>
                <strong style={{ color: 'var(--text-heading)', fontSize: '0.9rem' }}>Semester {user?.semester || "1"}</strong>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Career Goal</span>
                <strong style={{ color: 'var(--text-heading)', fontSize: '0.9rem' }}>{user?.careerGoal || "AI / ML Engineer"}</strong>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Skills Card */}
      <div className="content-card" style={{ marginTop: 20 }}>
        <span className="card-top-label">PORTFOLIO</span>
        <h3 style={{ marginBottom: 14 }}>Recognized Skills</h3>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {(user?.skills || ["Python", "Problem Solving", "Machine Learning"]).map((s, idx) => (
            <span
              key={idx}
              style={{
                background: 'var(--bg-pill)',
                color: 'var(--text-heading)',
                padding: '6px 14px',
                borderRadius: 'var(--radius-full)',
                fontSize: '0.85rem',
                fontWeight: 600
              }}
            >
              {s}
            </span>
          ))}
        </div>
      </div>

      {/* Bottom Profile Actions */}
      <div style={{ display: 'flex', gap: 14, marginTop: 24 }}>
        <Link to="/settings" className="btn btn-secondary">
          <Settings size={16} /> Account Settings
        </Link>
        <button onClick={handleLogout} className="btn btn-danger">
          <LogOut size={16} /> Logout
        </button>
      </div>
    </div>
  );
}
