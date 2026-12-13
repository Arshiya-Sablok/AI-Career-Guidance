import React, { useState, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setTargetCareer } from '../store/slices/careerSlice';
import {
  availableSkills,
  simulatorPresets,
  careerRoles,
  calculateCareerMatch,
  findTransferableSkills
} from '../data/whatIfData';
import {
  Sparkles,
  Sliders,
  Check,
  Plus,
  ArrowRight,
  TrendingUp,
  Unlock,
  Layers,
  Zap,
  Repeat,
  Compass,
  Briefcase,
  DollarSign,
  Clock,
  Target
} from 'lucide-react';

export default function CareerWhatIfSimulatorPage() {
  const dispatch = useDispatch();
  const { targetCareer: currentTarget } = useSelector((state) => state.career);

  // Selected skill IDs
  const [selectedSkills, setSelectedSkills] = useState(['python', 'sql']);
  const [filterCategory, setFilterCategory] = useState('All');
  
  // Comparative role selections
  const [compareRoleA, setCompareRoleA] = useState('data-analyst');
  const [compareRoleB, setCompareRoleB] = useState('ml-engineer');

  // Custom user-typed skill
  const [customSkillInput, setCustomSkillInput] = useState('');

  const toggleSkill = (id) => {
    setSelectedSkills(prev => 
      prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id]
    );
  };

  const handleApplyPreset = (presetSkills) => {
    setSelectedSkills(presetSkills);
  };

  const handleAddCustomSkill = (e) => {
    e.preventDefault();
    if (!customSkillInput.trim()) return;
    const clean = customSkillInput.trim().toLowerCase().replace(/\s+/g, '_');
    if (!selectedSkills.includes(clean)) {
      setSelectedSkills(prev => [...prev, clean]);
    }
    setCustomSkillInput('');
  };

  // Categories
  const categories = ['All', 'Languages', 'Frontend', 'Backend & APIs', 'Databases', 'Cloud & DevOps', 'AI & Data', 'Core CS'];

  const filteredSkills = useMemo(() => {
    if (filterCategory === 'All') return availableSkills;
    return availableSkills.filter(s => s.category === filterCategory);
  }, [filterCategory]);

  // Real-time career match calculations
  const matchResults = useMemo(() => {
    return careerRoles.map(role => calculateCareerMatch(role, selectedSkills))
      .sort((a, b) => b.percent - a.percent);
  }, [selectedSkills]);

  // Unlocked careers (>= 65%)
  const unlockedCareers = useMemo(() => {
    return matchResults.filter(r => r.isUnlocked);
  }, [matchResults]);

  // Transferable skills between selected 2 roles
  const transferable = useMemo(() => {
    return findTransferableSkills(compareRoleA, compareRoleB, selectedSkills);
  }, [compareRoleA, compareRoleB, selectedSkills]);

  const roleAObj = careerRoles.find(r => r.id === compareRoleA);
  const roleBObj = careerRoles.find(r => r.id === compareRoleB);

  const handleSetTarget = (title) => {
    dispatch(setTargetCareer(title));
    alert(`Target career set to "${title}"! Check your Dashboard and Roadmap.`);
  };

  return (
    <div style={{ maxWidth: 1100, margin: '0 auto', paddingBottom: 60 }}>
      {/* HERO BANNER */}
      <section className="dashboard-hero-banner" style={{ marginBottom: 24 }}>
        <div>
          <span className="card-top-label" style={{ color: '#ddd6fe' }}>CAREER WHAT-IF SIMULATOR</span>
          <h2 style={{ fontSize: '1.8rem', marginBottom: 8 }}>Explore Alternative Career Trajectories</h2>
          <p style={{ maxWidth: 650 }}>
            "What if I learn Python and SQL?" Select skills you're curious about, and watch how your career matches,
            transferable advantages, and earning potentials evolve in real time.
          </p>
        </div>
      </section>

      {/* QUICK PRESET LAUNCHERS */}
      <div className="content-card" style={{ marginBottom: 24, padding: 18 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
          <Sparkles size={18} color="var(--bg-accent)" />
          <strong style={{ fontSize: '0.88rem', color: 'var(--text-heading)' }}>
            1-CLICK SKILL PRESETS:
          </strong>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 10 }}>
          {simulatorPresets.map((preset, idx) => (
            <button
              key={idx}
              onClick={() => handleApplyPreset(preset.skills)}
              style={{
                padding: '10px 14px',
                textAlign: 'left',
                background: 'var(--bg-primary)',
                border: '1px solid var(--border-light)',
                borderRadius: 'var(--radius-sm)',
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
            >
              <div style={{ fontWeight: 700, fontSize: '0.82rem', color: 'var(--text-heading)' }}>
                {preset.name}
              </div>
              <small style={{ color: 'var(--text-muted)', fontSize: '0.72rem' }}>
                {preset.desc}
              </small>
            </button>
          ))}
        </div>
      </div>

      {/* INTERACTIVE SKILL SANDBOX SELECTOR */}
      <div className="content-card" style={{ marginBottom: 24 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16, flexWrap: 'wrap', gap: 10 }}>
          <div>
            <span className="card-top-label">SKILL SANDBOX</span>
            <h3 style={{ margin: '4px 0', color: 'var(--text-heading)' }}>
              Toggle Skills You Want to Learn ({selectedSkills.length} Active)
            </h3>
          </div>
          <button
            onClick={() => setSelectedSkills([])}
            style={{ fontSize: '0.78rem', color: 'var(--color-danger)', background: 'none', border: 'none', cursor: 'pointer', fontWeight: 600 }}
          >
            Clear All Skills
          </button>
        </div>

        {/* Category Filter Pills */}
        <div style={{ display: 'flex', gap: 6, overflowX: 'auto', paddingBottom: 10, marginBottom: 14 }}>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilterCategory(cat)}
              style={{
                padding: '6px 14px',
                borderRadius: 'var(--radius-full)',
                border: filterCategory === cat ? '1px solid var(--border-accent)' : '1px solid var(--border-light)',
                background: filterCategory === cat ? 'var(--bg-accent)' : 'var(--bg-primary)',
                color: filterCategory === cat ? '#ffffff' : 'var(--text-secondary)',
                fontSize: '0.75rem',
                fontWeight: 600,
                cursor: 'pointer',
                whiteSpace: 'nowrap'
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Skill Pills Grid */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 18 }}>
          {filteredSkills.map((skill) => {
            const isSelected = selectedSkills.includes(skill.id);
            return (
              <button
                key={skill.id}
                onClick={() => toggleSkill(skill.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                  padding: '8px 14px',
                  borderRadius: 'var(--radius-md)',
                  border: isSelected ? '2px solid var(--border-accent)' : '1px solid var(--border-light)',
                  background: isSelected ? 'var(--bg-accent-subtle)' : 'var(--bg-primary)',
                  color: isSelected ? 'var(--text-heading)' : 'var(--text-primary)',
                  fontWeight: isSelected ? 700 : 500,
                  fontSize: '0.82rem',
                  cursor: 'pointer',
                  transition: 'all 0.15s ease'
                }}
              >
                <span>{skill.icon}</span>
                <span>{skill.name}</span>
                {isSelected ? <Check size={14} color="var(--bg-accent)" /> : <Plus size={14} color="var(--text-muted)" />}
              </button>
            );
          })}
        </div>

        {/* Custom skill write-in */}
        <form onSubmit={handleAddCustomSkill} style={{ display: 'flex', gap: 8, maxWidth: 380 }}>
          <input
            type="text"
            value={customSkillInput}
            onChange={(e) => setCustomSkillInput(e.target.value)}
            placeholder="Add custom skill (e.g. GraphQL, Solidity)..."
            style={{
              flex: 1,
              padding: '8px 12px',
              borderRadius: 'var(--radius-sm)',
              border: '1px solid var(--border-light)',
              background: 'var(--bg-input)',
              color: 'var(--text-primary)',
              fontSize: '0.8rem'
            }}
          />
          <button type="submit" className="btn btn-secondary" style={{ padding: '8px 14px', fontSize: '0.8rem' }}>
            Add Skill
          </button>
        </form>
      </div>

      {/* REAL-TIME CAREER MATCH SIMULATION CARDS */}
      <div style={{ marginBottom: 32 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <div>
            <span className="card-top-label">SIMULATED CAREER PATHS</span>
            <h3 style={{ margin: '4px 0', color: 'var(--text-heading)' }}>
              How Your Chosen Skills Align with Market Roles
            </h3>
          </div>
          <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
            <strong>{unlockedCareers.length}</strong> roles unlocked (≥65%)
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 16 }}>
          {matchResults.map((result) => {
            const { career, percent, isUnlocked, missingCore } = result;
            return (
              <div
                key={career.id}
                className="content-card"
                style={{
                  border: isUnlocked ? '2px solid #86efac' : '1px solid var(--border-light)',
                  background: isUnlocked ? 'var(--bg-card)' : 'var(--bg-primary)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between'
                }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
                    <div>
                      <span style={{
                        fontSize: '0.7rem',
                        fontWeight: 700,
                        padding: '2px 8px',
                        borderRadius: 'var(--radius-full)',
                        background: isUnlocked ? '#dcfce7' : 'var(--bg-primary)',
                        color: isUnlocked ? '#15803d' : 'var(--text-muted)'
                      }}>
                        {isUnlocked ? "UNLOCKED 🚀" : "REQUIRES PREREQS"}
                      </span>
                      <h4 style={{ margin: '6px 0 2px', fontSize: '1.05rem', color: 'var(--text-heading)' }}>
                        {career.title}
                      </h4>
                      <small style={{ color: 'var(--text-muted)' }}>{career.category}</small>
                    </div>

                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontSize: '1.5rem', fontWeight: 900, color: percent >= 65 ? '#15803d' : 'var(--text-heading)' }}>
                        {percent}%
                      </div>
                      <small style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Match Score</small>
                    </div>
                  </div>

                  <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', margin: '8px 0 12px' }}>
                    {career.description}
                  </p>

                  <div className="progress-bar-container" style={{ height: 6, marginBottom: 12 }}>
                    <div className="progress-bar-fill" style={{ width: `${percent}%` }} />
                  </div>

                  {/* Missing Core Skills to reach 100% */}
                  {missingCore.length > 0 && (
                    <div style={{ marginBottom: 12 }}>
                      <span style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--text-muted)', display: 'block', marginBottom: 4 }}>
                        MISSING TO REACH 100%:
                      </span>
                      <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
                        {missingCore.map(m => {
                          const skillInfo = availableSkills.find(s => s.id === m);
                          return (
                            <button
                              key={m}
                              onClick={() => toggleSkill(m)}
                              style={{
                                padding: '2px 8px',
                                background: '#fef3c7',
                                color: '#92400e',
                                borderRadius: 4,
                                border: 'none',
                                fontSize: '0.7rem',
                                fontWeight: 600,
                                cursor: 'pointer',
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: 4
                              }}
                              title="Click to add this skill to simulation"
                            >
                              + {skillInfo ? skillInfo.name : m}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 12, borderTop: '1px solid var(--border-light)' }}>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    Avg: <strong>{career.avgSalary}</strong>
                  </div>
                  <button
                    onClick={() => handleSetTarget(career.title)}
                    className="btn btn-secondary"
                    style={{ padding: '6px 12px', fontSize: '0.75rem', fontWeight: 700 }}
                  >
                    Select as Target →
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* TRANSFERABLE SKILLS COMPARATOR */}
      <div className="content-card" style={{ marginBottom: 24 }}>
        <div style={{ marginBottom: 16 }}>
          <span className="card-top-label">PIVOT & MOBILITY ANALYSIS</span>
          <h3 style={{ margin: '4px 0', color: 'var(--text-heading)' }}>
            Transferable Skills Between Two Roles
          </h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
            See how learning one skillset allows you to seamlessly pivot between different tech professions.
          </p>
        </div>

        {/* Dropdowns */}
        <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', marginBottom: 20 }}>
          <div style={{ flex: 1, minWidth: 220 }}>
            <label style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', display: 'block', marginBottom: 4 }}>
              ROLE 1
            </label>
            <select
              value={compareRoleA}
              onChange={(e) => setCompareRoleA(e.target.value)}
              style={{
                width: '100%',
                padding: '10px 12px',
                borderRadius: 'var(--radius-sm)',
                border: '1px solid var(--border-light)',
                background: 'var(--bg-input)',
                color: 'var(--text-primary)',
                fontWeight: 600
              }}
            >
              {careerRoles.map(r => (
                <option key={r.id} value={r.id}>{r.title}</option>
              ))}
            </select>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 8px', alignSelf: 'flex-end', height: 42 }}>
            <Repeat size={20} color="var(--bg-accent)" />
          </div>

          <div style={{ flex: 1, minWidth: 220 }}>
            <label style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', display: 'block', marginBottom: 4 }}>
              ROLE 2
            </label>
            <select
              value={compareRoleB}
              onChange={(e) => setCompareRoleB(e.target.value)}
              style={{
                width: '100%',
                padding: '10px 12px',
                borderRadius: 'var(--radius-sm)',
                border: '1px solid var(--border-light)',
                background: 'var(--bg-input)',
                color: 'var(--text-primary)',
                fontWeight: 600
              }}
            >
              {careerRoles.map(r => (
                <option key={r.id} value={r.id}>{r.title}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Transferable Skills Pill View */}
        <div style={{ padding: 16, background: 'var(--bg-primary)', borderRadius: 'var(--radius-md)', marginBottom: 20 }}>
          <strong style={{ fontSize: '0.85rem', color: 'var(--text-heading)', display: 'block', marginBottom: 8 }}>
            Shared Core & Secondary Skills Between {roleAObj?.title} and {roleBObj?.title}:
          </strong>
          {transferable.length > 0 ? (
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {transferable.map(s => (
                <div
                  key={s.id}
                  style={{
                    padding: '6px 12px',
                    borderRadius: 'var(--radius-full)',
                    background: s.selected ? 'var(--color-success-bg)' : 'var(--bg-card)',
                    border: s.selected ? '1px solid #86efac' : '1px solid var(--border-light)',
                    color: s.selected ? '#14532d' : 'var(--text-primary)',
                    fontSize: '0.8rem',
                    fontWeight: 600,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 6
                  }}
                >
                  <span>{s.icon}</span>
                  <span>{s.name}</span>
                  {s.selected && <Check size={12} color="#15803d" />}
                </div>
              ))}
            </div>
          ) : (
            <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              These two career paths have distinct specializations with minimal overlap.
            </p>
          )}
        </div>

        {/* Side-by-side Comparison Matrix */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 16 }}>
          <div style={{ padding: 16, background: 'var(--bg-primary)', borderRadius: 'var(--radius-sm)' }}>
            <h4 style={{ margin: '0 0 10px', color: 'var(--text-heading)' }}>{roleAObj?.title}</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: '0.8rem' }}>
              <div>💰 Avg Package: <strong>{roleAObj?.avgSalary}</strong></div>
              <div>⏱️ Time to Ready: <strong>{roleAObj?.timeToReady}</strong></div>
              <div>📐 Math Intensity: <strong>{roleAObj?.mathIntensity}</strong></div>
              <div>💻 Coding Intensity: <strong>{roleAObj?.codingIntensity}</strong></div>
              <div>🏠 Remote Ratio: <strong>{roleAObj?.remoteRatio}</strong></div>
            </div>
          </div>

          <div style={{ padding: 16, background: 'var(--bg-primary)', borderRadius: 'var(--radius-sm)' }}>
            <h4 style={{ margin: '0 0 10px', color: 'var(--text-heading)' }}>{roleBObj?.title}</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: '0.8rem' }}>
              <div>💰 Avg Package: <strong>{roleBObj?.avgSalary}</strong></div>
              <div>⏱️ Time to Ready: <strong>{roleBObj?.timeToReady}</strong></div>
              <div>📐 Math Intensity: <strong>{roleBObj?.mathIntensity}</strong></div>
              <div>💻 Coding Intensity: <strong>{roleBObj?.codingIntensity}</strong></div>
              <div>🏠 Remote Ratio: <strong>{roleBObj?.remoteRatio}</strong></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
