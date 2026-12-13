import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { setTargetCareer } from '../store/slices/careerSlice';
import { realityCheckerCareers } from '../data/realityCheckerData';
import {
  Compass,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Briefcase,
  HelpCircle,
  TrendingUp,
  Award,
  ChevronRight,
  ShieldAlert,
  Zap,
  Sparkles,
  BookOpen
} from 'lucide-react';

export default function CareerRealityCheckerPage() {
  const dispatch = useDispatch();
  const { targetCareer } = useSelector((state) => state.career);

  // Match target career with realityChecker data or default to first
  const initialCareer = realityCheckerCareers.find(c => 
    c.title.toLowerCase().includes(targetCareer.toLowerCase()) || 
    targetCareer.toLowerCase().includes(c.title.toLowerCase())
  ) || realityCheckerCareers[0];

  const [selectedCareer, setSelectedCareer] = useState(initialCareer);
  const [activeTab, setActiveTab] = useState('myths'); // 'myths', 'dayInLife', 'skills', 'responsibilities', 'interviews', 'checklist'

  // Readiness Checklist state backed by localStorage
  const storageKey = `reality_checklist_${selectedCareer.id}`;
  const [checkedItems, setCheckedItems] = useState(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      return saved ? JSON.parse(saved) : {};
    } catch (e) {
      return {};
    }
  });

  // When selectedCareer changes, load its checklist
  useEffect(() => {
    try {
      const saved = localStorage.getItem(`reality_checklist_${selectedCareer.id}`);
      setCheckedItems(saved ? JSON.parse(saved) : {});
    } catch (e) {
      setCheckedItems({});
    }
  }, [selectedCareer.id]);

  const toggleChecklist = (id) => {
    const updated = { ...checkedItems, [id]: !checkedItems[id] };
    setCheckedItems(updated);
    try {
      localStorage.setItem(`reality_checklist_${selectedCareer.id}`, JSON.stringify(updated));
    } catch (e) {}
  };

  const totalChecklist = selectedCareer.readinessChecklist.length;
  const completedChecklist = selectedCareer.readinessChecklist.filter(item => checkedItems[item.id]).length;
  const readinessPercent = Math.round((completedChecklist / (totalChecklist || 1)) * 100);

  const handleSetTarget = () => {
    dispatch(setTargetCareer(selectedCareer.title));
    alert(`Target career set to "${selectedCareer.title}". Your dashboard roadmap has been synced!`);
  };

  return (
    <div style={{ maxWidth: 1100, margin: '0 auto', paddingBottom: 60 }}>
      {/* HEADER BANNER */}
      <section className="dashboard-hero-banner" style={{ marginBottom: 24 }}>
        <div>
          <span className="card-top-label" style={{ color: '#ddd6fe' }}>CAREER REALITY CHECKER</span>
          <h2 style={{ fontSize: '1.8rem', marginBottom: 8 }}>Discover What Careers Actually Require</h2>
          <p style={{ maxWidth: 650 }}>
            Don't waste months preparing for the wrong expectations. See unfiltered day-in-the-life schedules, 
            myth-busting realities, must-have technical competencies, and your live readiness checklist.
          </p>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'flex-end' }}>
          <button 
            onClick={handleSetTarget}
            className="btn btn-secondary" 
            style={{ fontWeight: 700, color: '#4c1d95', whiteSpace: 'nowrap' }}
          >
            <Sparkles size={16} /> Make My Target Career
          </button>
        </div>
      </section>

      {/* CAREER SELECTOR PILLS / CARDS */}
      <div style={{ display: 'flex', gap: 10, overflowX: 'auto', paddingBottom: 10, marginBottom: 24 }}>
        {realityCheckerCareers.map((c) => {
          const isSelected = selectedCareer.id === c.id;
          return (
            <button
              key={c.id}
              onClick={() => setSelectedCareer(c)}
              style={{
                flexShrink: 0,
                padding: '12px 18px',
                borderRadius: 'var(--radius-md)',
                border: isSelected ? '2px solid var(--border-accent)' : '1px solid var(--border-light)',
                background: isSelected ? 'var(--bg-accent-subtle)' : 'var(--bg-card)',
                color: isSelected ? 'var(--text-heading)' : 'var(--text-primary)',
                fontWeight: isSelected ? 700 : 500,
                cursor: 'pointer',
                textAlign: 'left',
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                transition: 'all 0.2s ease',
                boxShadow: isSelected ? 'var(--shadow-md)' : 'none'
              }}
            >
              <div style={{
                width: 32,
                height: 32,
                borderRadius: 8,
                background: isSelected ? 'var(--bg-accent)' : 'var(--bg-primary)',
                color: isSelected ? '#ffffff' : 'var(--text-heading)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '0.9rem',
                fontWeight: 700
              }}>
                {c.title.charAt(0)}
              </div>
              <div>
                <div style={{ fontSize: '0.9rem', whiteSpace: 'nowrap' }}>{c.title}</div>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>{c.avgSalary}</div>
              </div>
            </button>
          );
        })}
      </div>

      {/* QUICK REALITY SNAPSHOT GRID */}
      <div className="card-grid-4" style={{ marginBottom: 24 }}>
        <div className="content-card">
          <span className="card-top-label">ENTRY SALARY RANGE</span>
          <div style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-heading)', marginTop: 4 }}>
            {selectedCareer.avgSalary}
          </div>
          <small style={{ color: 'var(--text-muted)' }}>Typical 0-2 yrs CTC</small>
        </div>

        <div className="content-card">
          <span className="card-top-label">WORK-LIFE BALANCE</span>
          <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#15803d', marginTop: 4 }}>
            {selectedCareer.workLifeBalance}
          </div>
          <small style={{ color: 'var(--text-muted)' }}>Industry benchmark</small>
        </div>

        <div className="content-card">
          <span className="card-top-label">REMOTE OPPORTUNITIES</span>
          <div style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--bg-accent)', marginTop: 4 }}>
            {selectedCareer.remoteAvailability}
          </div>
          <small style={{ color: 'var(--text-muted)' }}>Post-pandemic trends</small>
        </div>

        <div className="content-card">
          <span className="card-top-label">YOUR READINESS</span>
          <div style={{ fontSize: '1.25rem', fontWeight: 800, color: readinessPercent >= 60 ? '#15803d' : '#b45309', marginTop: 4 }}>
            {readinessPercent}% Ready
          </div>
          <div className="progress-bar-container" style={{ height: 6, marginTop: 6 }}>
            <div className="progress-bar-fill" style={{ width: `${readinessPercent}%` }} />
          </div>
        </div>
      </div>

      {/* TABS NAVIGATION */}
      <div style={{ display: 'flex', gap: 8, borderBottom: '1px solid var(--border-light)', marginBottom: 24, overflowX: 'auto' }}>
        {[
          { key: 'myths', label: '🎭 Myth vs Reality' },
          { key: 'dayInLife', label: '⏰ Day in the Life' },
          { key: 'skills', label: '🛠️ Required Skills Matrix' },
          { key: 'responsibilities', label: '📋 First 90 Days' },
          { key: 'interviews', label: '🎯 Interview Gotchas' },
          { key: 'checklist', label: `✅ Readiness Checklist (${completedChecklist}/${totalChecklist})` }
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            style={{
              padding: '12px 18px',
              border: 'none',
              borderBottom: activeTab === tab.key ? '3px solid var(--bg-accent)' : '3px solid transparent',
              background: 'transparent',
              color: activeTab === tab.key ? 'var(--bg-accent)' : 'var(--text-secondary)',
              fontWeight: activeTab === tab.key ? 700 : 500,
              cursor: 'pointer',
              fontSize: '0.9rem',
              whiteSpace: 'nowrap'
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* TAB CONTENT 1: MYTH VS REALITY */}
      {activeTab === 'myths' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ padding: '14px 18px', background: 'var(--bg-accent-subtle)', borderRadius: 'var(--radius-md)', display: 'flex', gap: 12, alignItems: 'center' }}>
            <ShieldAlert size={22} color="var(--bg-accent)" style={{ flexShrink: 0 }} />
            <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-heading)' }}>
              <strong>Unvarnished Truth:</strong> Hype online often glorifies roles. Here is the daily reality junior engineers report once they start.
            </p>
          </div>

          {selectedCareer.mythsVsReality.map((item, idx) => (
            <div key={idx} className="content-card" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20 }}>
              <div style={{ padding: 16, background: '#fee2e2', borderRadius: 'var(--radius-sm)', borderLeft: '4px solid #b91c1c' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#991b1b', fontWeight: 700, fontSize: '0.85rem', marginBottom: 6 }}>
                  <AlertTriangle size={16} /> POPULAR MYTH #{idx + 1}
                </div>
                <p style={{ margin: 0, fontSize: '0.92rem', color: '#7f1d1d' }}>
                  "{item.myth}"
                </p>
              </div>

              <div style={{ padding: 16, background: '#dcfce7', borderRadius: 'var(--radius-sm)', borderLeft: '4px solid #15803d' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#166534', fontWeight: 700, fontSize: '0.85rem', marginBottom: 6 }}>
                  <CheckCircle2 size={16} /> INDUSTRY REALITY
                </div>
                <p style={{ margin: 0, fontSize: '0.92rem', color: '#14532d' }}>
                  {item.reality}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB CONTENT 2: DAY IN THE LIFE */}
      {activeTab === 'dayInLife' && (
        <div className="content-card">
          <div style={{ marginBottom: 20 }}>
            <span className="card-top-label">ACTUAL WORKDAY TIMELINE</span>
            <h3 style={{ color: 'var(--text-heading)', margin: '4px 0 8px' }}>
              A Typical Tuesday for a Junior {selectedCareer.title}
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
              Notice how little time is spent staring at complex theoretical equations versus actual team collaboration, debugging, and testing.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {selectedCareer.dayInTheLife.map((slot, idx) => (
              <div
                key={idx}
                style={{
                  display: 'flex',
                  gap: 18,
                  padding: '14px 16px',
                  background: 'var(--bg-primary)',
                  borderRadius: 'var(--radius-md)',
                  alignItems: 'flex-start'
                }}
              >
                <div style={{
                  padding: '6px 12px',
                  background: 'var(--bg-accent)',
                  color: '#ffffff',
                  borderRadius: 'var(--radius-sm)',
                  fontWeight: 700,
                  fontSize: '0.8rem',
                  whiteSpace: 'nowrap',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6
                }}>
                  <Clock size={14} />
                  {slot.time}
                </div>
                <div style={{ flex: 1 }}>
                  <h4 style={{ margin: '0 0 4px', fontSize: '0.95rem', color: 'var(--text-heading)' }}>
                    {slot.task}
                  </h4>
                  <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                    {slot.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB CONTENT 3: REQUIRED SKILLS MATRIX */}
      {activeTab === 'skills' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          {/* Tech Skills */}
          <div className="content-card">
            <span className="card-top-label">TECHNICAL PREREQUISITES</span>
            <h3 style={{ color: 'var(--text-heading)', margin: '4px 0 16px' }}>
              What Recruiter Screeners Specifically Look For
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 14 }}>
              {selectedCareer.requiredTechSkills.map((skill, idx) => (
                <div
                  key={idx}
                  style={{
                    padding: 14,
                    border: '1px solid var(--border-light)',
                    borderRadius: 'var(--radius-sm)',
                    background: 'var(--bg-primary)'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                    <strong style={{ color: 'var(--text-heading)', fontSize: '0.95rem' }}>{skill.name}</strong>
                    <span style={{
                      fontSize: '0.72rem',
                      fontWeight: 700,
                      padding: '2px 8px',
                      borderRadius: 'var(--radius-full)',
                      background: skill.importance === 'Must-Have' ? '#fee2e2' : '#fef3c7',
                      color: skill.importance === 'Must-Have' ? '#991b1b' : '#92400e'
                    }}>
                      {skill.importance}
                    </span>
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--bg-accent)', fontWeight: 600, marginBottom: 4 }}>
                    Expected Level: {skill.level}
                  </div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    {skill.reason}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Soft Skills */}
          <div className="content-card">
            <span className="card-top-label">CRUCIAL NON-TECHNICAL SKILLS</span>
            <h3 style={{ color: 'var(--text-heading)', margin: '4px 0 16px' }}>
              Why 40% of Probationary Fires Happen Due to Soft Skills
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 14 }}>
              {selectedCareer.requiredSoftSkills.map((soft, idx) => (
                <div key={idx} style={{ padding: 14, background: 'var(--bg-primary)', borderRadius: 'var(--radius-sm)' }}>
                  <div style={{ fontWeight: 700, color: 'var(--text-heading)', fontSize: '0.9rem', marginBottom: 4 }}>
                    {soft.name}
                  </div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    {soft.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB CONTENT 4: FIRST 90 DAYS */}
      {activeTab === 'responsibilities' && (
        <div className="content-card">
          <span className="card-top-label">CAREER ONBOARDING PHASES</span>
          <h3 style={{ color: 'var(--text-heading)', margin: '4px 0 16px' }}>
            What Your First 90 Days on the Job Look Like
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {selectedCareer.entryLevelResponsibilities.map((phase, idx) => (
              <div
                key={idx}
                style={{
                  display: 'flex',
                  gap: 16,
                  padding: 18,
                  border: '1px solid var(--border-light)',
                  borderRadius: 'var(--radius-md)',
                  background: 'var(--bg-primary)'
                }}
              >
                <div style={{
                  padding: '8px 14px',
                  background: 'var(--bg-accent)',
                  color: '#ffffff',
                  borderRadius: 'var(--radius-sm)',
                  fontWeight: 800,
                  fontSize: '0.82rem',
                  alignSelf: 'flex-start',
                  whiteSpace: 'nowrap'
                }}>
                  {phase.phase}
                </div>
                <div>
                  <h4 style={{ margin: '0 0 6px', color: 'var(--text-heading)', fontSize: '1rem' }}>
                    {phase.title}
                  </h4>
                  <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: 1.6 }}>
                    {phase.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB CONTENT 5: INTERVIEW GOTCHAS */}
      {activeTab === 'interviews' && (
        <div className="content-card">
          <span className="card-top-label">INTERVIEW SCREENING REALITY</span>
          <h3 style={{ color: 'var(--text-heading)', margin: '4px 0 16px' }}>
            Actual Technical & Conceptual Questions Candidates Struggle With
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {selectedCareer.commonInterviewTopics.map((item, idx) => (
              <div
                key={idx}
                style={{
                  padding: 16,
                  background: 'var(--bg-primary)',
                  borderRadius: 'var(--radius-md)',
                  borderLeft: '4px solid var(--bg-accent)'
                }}
              >
                <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--bg-accent)', textTransform: 'uppercase', marginBottom: 4 }}>
                  FOCUS AREA: {item.topic}
                </div>
                <div style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-heading)' }}>
                  "{item.question}"
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB CONTENT 6: READINESS CHECKLIST */}
      {activeTab === 'checklist' && (
        <div className="content-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16, flexWrap: 'wrap', gap: 10 }}>
            <div>
              <span className="card-top-label">PRACTICAL AUDIT</span>
              <h3 style={{ color: 'var(--text-heading)', margin: '4px 0' }}>
                Your Day-1 Role Readiness Checklist
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                Check off items you have genuinely mastered. Progress is stored in your browser.
              </p>
            </div>
            <div style={{ textAlign: 'right' }}>
              <span style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--bg-accent)' }}>
                {completedChecklist} / {totalChecklist}
              </span>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Items Verified</div>
            </div>
          </div>

          <div className="progress-bar-container" style={{ height: 10, marginBottom: 20 }}>
            <div className="progress-bar-fill" style={{ width: `${readinessPercent}%` }} />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {selectedCareer.readinessChecklist.map((item) => {
              const isChecked = !!checkedItems[item.id];
              return (
                <div
                  key={item.id}
                  onClick={() => toggleChecklist(item.id)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 14,
                    padding: '14px 16px',
                    borderRadius: 'var(--radius-md)',
                    border: isChecked ? '1px solid #86efac' : '1px solid var(--border-light)',
                    background: isChecked ? 'var(--color-success-bg)' : 'var(--bg-primary)',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease'
                  }}
                >
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => {}}
                    style={{ width: 18, height: 18, accentColor: 'var(--bg-accent)', cursor: 'pointer' }}
                  />
                  <div style={{ flex: 1 }}>
                    <span style={{
                      fontSize: '0.72rem',
                      fontWeight: 700,
                      color: 'var(--text-muted)',
                      textTransform: 'uppercase',
                      display: 'block',
                      marginBottom: 2
                    }}>
                      {item.category}
                    </span>
                    <span style={{
                      fontSize: '0.9rem',
                      color: isChecked ? '#14532d' : 'var(--text-primary)',
                      fontWeight: isChecked ? 600 : 400,
                      textDecoration: isChecked ? 'line-through' : 'none'
                    }}>
                      {item.text}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
