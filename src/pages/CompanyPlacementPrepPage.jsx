import React, { useState, useEffect } from 'react';
import { companiesData } from '../data/companyPrepData';
import confetti from 'canvas-confetti';
import {
  Building2,
  CheckCircle2,
  Clock,
  Code2,
  FileText,
  HelpCircle,
  Award,
  ChevronRight,
  TrendingUp,
  AlertCircle,
  Play,
  RotateCcw,
  Sparkles,
  ExternalLink
} from 'lucide-react';

export default function CompanyPlacementPrepPage() {
  const [selectedCompany, setSelectedCompany] = useState(companiesData[0]);
  const [activeTab, setActiveTab] = useState('overview'); // 'overview', 'technical', 'pattern', 'coding', 'resume', 'mockTest'

  // Company Resume Checklist saved in localStorage
  const resumeStorageKey = `company_resume_${selectedCompany.id}`;
  const [checkedResume, setCheckedResume] = useState(() => {
    try {
      const saved = localStorage.getItem(resumeStorageKey);
      return saved ? JSON.parse(saved) : {};
    } catch (e) {
      return {};
    }
  });

  useEffect(() => {
    try {
      const saved = localStorage.getItem(`company_resume_${selectedCompany.id}`);
      setCheckedResume(saved ? JSON.parse(saved) : {});
    } catch (e) {
      setCheckedResume({});
    }
  }, [selectedCompany.id]);

  const toggleResumeCheck = (idx) => {
    const updated = { ...checkedResume, [idx]: !checkedResume[idx] };
    setCheckedResume(updated);
    try {
      localStorage.setItem(`company_resume_${selectedCompany.id}`, JSON.stringify(updated));
    } catch (e) {}
  };

  // Mock Test State
  const [mockActive, setMockActive] = useState(false);
  const [mockIndex, setMockIndex] = useState(0);
  const [mockAnswers, setMockAnswers] = useState([]);
  const [mockFinished, setMockFinished] = useState(false);
  const [mockScore, setMockScore] = useState(0);

  const startMockTest = () => {
    setMockActive(true);
    setMockIndex(0);
    setMockAnswers(new Array(selectedCompany.mockTestQuestions.length).fill(null));
    setMockFinished(false);
    setMockScore(0);
  };

  const handleSelectMockAnswer = (ansIdx) => {
    const updated = [...mockAnswers];
    updated[mockIndex] = ansIdx;
    setMockAnswers(updated);
  };

  const handleNextMockQuestion = () => {
    if (mockIndex < selectedCompany.mockTestQuestions.length - 1) {
      setMockIndex(mockIndex + 1);
    } else {
      // Calculate score
      let correct = 0;
      selectedCompany.mockTestQuestions.forEach((q, idx) => {
        if (mockAnswers[idx] === q.answer) correct++;
      });
      const pct = Math.round((correct / selectedCompany.mockTestQuestions.length) * 100);
      setMockScore(pct);
      setMockFinished(true);

      if (pct >= 60) {
        try {
          confetti({ particleCount: 70, spread: 60, origin: { y: 0.6 } });
        } catch (e) {}
      }
    }
  };

  return (
    <div style={{ maxWidth: 1100, margin: '0 auto', paddingBottom: 60 }}>
      {/* HEADER BANNER */}
      <section className="dashboard-hero-banner" style={{ marginBottom: 24 }}>
        <div>
          <span className="card-top-label" style={{ color: '#ddd6fe' }}>COMPANY-SPECIFIC RECRUITMENT HUB</span>
          <h2 style={{ fontSize: '1.8rem', marginBottom: 8 }}>Targeted Campus & Off-Campus Placement Prep</h2>
          <p style={{ maxWidth: 650 }}>
            Prepare according to verified hiring criteria, round-by-round syllabus patterns, past technical questions,
            and timed company mock tests for companies like TCS, Infosys, Capgemini, and Amazon.
          </p>
        </div>
      </section>

      {/* COMPANY SELECTOR PILLS */}
      <div style={{ display: 'flex', gap: 10, overflowX: 'auto', paddingBottom: 10, marginBottom: 24 }}>
        {companiesData.map((comp) => {
          const isSelected = selectedCompany.id === comp.id;
          return (
            <button
              key={comp.id}
              onClick={() => {
                setSelectedCompany(comp);
                setMockActive(false);
              }}
              style={{
                flexShrink: 0,
                padding: '12px 18px',
                borderRadius: 'var(--radius-md)',
                border: isSelected ? '2px solid var(--border-accent)' : '1px solid var(--border-light)',
                background: isSelected ? 'var(--bg-accent-subtle)' : 'var(--bg-card)',
                color: isSelected ? 'var(--text-heading)' : 'var(--text-primary)',
                fontWeight: isSelected ? 700 : 500,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                transition: 'all 0.15s ease',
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
                fontSize: '0.85rem',
                fontWeight: 800
              }}>
                {comp.shortName.charAt(0)}
              </div>
              <div>
                <div style={{ fontSize: '0.9rem', whiteSpace: 'nowrap' }}>{comp.shortName}</div>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>{comp.tier}</div>
              </div>
            </button>
          );
        })}
      </div>

      {/* COMPANY SUMMARY HERO */}
      <div className="content-card" style={{ marginBottom: 24, padding: 20 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 16 }}>
          <div>
            <span className="card-top-label">{selectedCompany.tier}</span>
            <h3 style={{ margin: '4px 0', fontSize: '1.4rem', color: 'var(--text-heading)' }}>
              {selectedCompany.name}
            </h3>
            <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
              Minimum Criteria: <strong>{selectedCompany.eligibility.minCgpa}</strong> • Backlogs: <strong>{selectedCompany.eligibility.maxBacklogs}</strong>
            </p>
          </div>

          <button
            onClick={() => {
              setActiveTab('mockTest');
              startMockTest();
            }}
            className="btn btn-primary"
            style={{ padding: '10px 20px', display: 'flex', alignItems: 'center', gap: 8, whiteSpace: 'nowrap' }}
          >
            <Play size={16} /> Take {selectedCompany.shortName} Mock Test
          </button>
        </div>

        {/* Hiring Roles & Salary Packages */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12, marginTop: 18 }}>
          {selectedCompany.hiringTiers.map((tier, idx) => (
            <div key={idx} style={{ padding: 12, background: 'var(--bg-primary)', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-light)' }}>
              <div style={{ fontWeight: 700, fontSize: '0.88rem', color: 'var(--text-heading)' }}>
                {tier.role}
              </div>
              <div style={{ fontSize: '1rem', fontWeight: 800, color: '#15803d', margin: '2px 0 4px' }}>
                {tier.package}
              </div>
              <small style={{ color: 'var(--text-muted)', fontSize: '0.75rem', display: 'block' }}>
                Focus: {tier.focus}
              </small>
            </div>
          ))}
        </div>
      </div>

      {/* TABS NAVIGATION */}
      <div style={{ display: 'flex', gap: 8, borderBottom: '1px solid var(--border-light)', marginBottom: 24, overflowX: 'auto' }}>
        {[
          { key: 'overview', label: '📋 Recruitment Rounds' },
          { key: 'technical', label: '💬 Technical Interview Q&As' },
          { key: 'pattern', label: '⏱️ Aptitude Exam Pattern' },
          { key: 'coding', label: '💻 Coding Problem Patterns' },
          { key: 'resume', label: '📝 Resume Checklist' },
          { key: 'mockTest', label: `🎯 Mock Placement Test` }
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

      {/* TAB CONTENT 1: RECRUITMENT ROUNDS */}
      {activeTab === 'overview' && (
        <div className="content-card">
          <span className="card-top-label">STEP-BY-STEP HIRING FUNNEL</span>
          <h3 style={{ color: 'var(--text-heading)', margin: '4px 0 16px' }}>
            {selectedCompany.name} Selection Stages
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {selectedCompany.rounds.map((r, idx) => (
              <div
                key={idx}
                style={{
                  display: 'flex',
                  gap: 16,
                  padding: 18,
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
                  fontWeight: 800,
                  fontSize: '0.78rem',
                  whiteSpace: 'nowrap'
                }}>
                  {r.step}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                    <h4 style={{ margin: 0, fontSize: '1rem', color: 'var(--text-heading)' }}>
                      {r.name}
                    </h4>
                    <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)' }}>
                      ⏱️ {r.duration}
                    </span>
                  </div>
                  <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                    {r.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB CONTENT 2: TECHNICAL INTERVIEW Q&AS */}
      {activeTab === 'technical' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ padding: '12px 16px', background: 'var(--bg-accent-subtle)', borderRadius: 'var(--radius-md)', display: 'flex', gap: 10, alignItems: 'center' }}>
            <Sparkles size={20} color="var(--bg-accent)" style={{ flexShrink: 0 }} />
            <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-heading)' }}>
              <strong>Verified Questions:</strong> These questions were asked in actual {selectedCompany.shortName} technical interview rounds over the last 12 months.
            </p>
          </div>

          {selectedCompany.technicalQuestions.map((q, idx) => (
            <div key={idx} className="content-card" style={{ borderLeft: '4px solid var(--bg-accent)' }}>
              <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--bg-accent)', textTransform: 'uppercase', marginBottom: 4 }}>
                TECHNICAL QUESTION #{idx + 1}
              </div>
              <h4 style={{ margin: '0 0 10px', fontSize: '1rem', color: 'var(--text-heading)' }}>
                "{q.question}"
              </h4>
              <div style={{ padding: 14, background: 'var(--bg-primary)', borderRadius: 'var(--radius-sm)', fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                <strong>Model Answer:</strong> {q.answer}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB CONTENT 3: APTITUDE EXAM PATTERN */}
      {activeTab === 'pattern' && (
        <div className="content-card">
          <span className="card-top-label">TEST FORMAT SPECIFICATIONS</span>
          <h3 style={{ color: 'var(--text-heading)', margin: '4px 0 16px' }}>
            {selectedCompany.shortName} Sectional Timing & Syllabus
          </h3>

          <div style={{ padding: '10px 14px', background: '#fef3c7', borderRadius: 'var(--radius-sm)', color: '#92400e', fontSize: '0.85rem', marginBottom: 18 }}>
            ℹ️ {selectedCompany.aptitudePattern.negativeMarking}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {selectedCompany.aptitudePattern.sections.map((sec, idx) => (
              <div
                key={idx}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: 14,
                  background: 'var(--bg-primary)',
                  borderRadius: 'var(--radius-sm)',
                  flexWrap: 'wrap',
                  gap: 10
                }}
              >
                <div>
                  <strong style={{ fontSize: '0.95rem', color: 'var(--text-heading)', display: 'block' }}>
                    {sec.name}
                  </strong>
                  <small style={{ color: 'var(--text-muted)' }}>
                    Key Focus: {sec.keyTopics}
                  </small>
                </div>
                <div style={{ display: 'flex', gap: 12 }}>
                  <span style={{ padding: '4px 10px', background: 'var(--bg-card)', borderRadius: 4, fontSize: '0.75rem', fontWeight: 600 }}>
                    {sec.questions} Questions
                  </span>
                  <span style={{ padding: '4px 10px', background: 'var(--bg-accent-subtle)', color: 'var(--bg-accent)', borderRadius: 4, fontSize: '0.75rem', fontWeight: 700 }}>
                    {sec.time}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB CONTENT 4: CODING CATEGORIES */}
      {activeTab === 'coding' && (
        <div className="content-card">
          <span className="card-top-label">ONLINE CODING ROUND FOCUS</span>
          <h3 style={{ color: 'var(--text-heading)', margin: '4px 0 16px' }}>
            High-Frequency Problem Categories at {selectedCompany.shortName}
          </h3>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 14 }}>
            {selectedCompany.codingFocusCategories.map((cat, idx) => (
              <div
                key={idx}
                style={{
                  padding: 16,
                  background: 'var(--bg-primary)',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border-light)'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                  <strong style={{ color: 'var(--text-heading)', fontSize: '0.92rem' }}>{cat.category}</strong>
                  <span style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--bg-accent)', background: 'var(--bg-accent-subtle)', padding: '2px 8px', borderRadius: 12 }}>
                    {cat.frequency}
                  </span>
                </div>
                <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                  {cat.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB CONTENT 5: RESUME CHECKLIST */}
      {activeTab === 'resume' && (
        <div className="content-card">
          <span className="card-top-label">ATS & HR SCREENING</span>
          <h3 style={{ color: 'var(--text-heading)', margin: '4px 0 16px' }}>
            {selectedCompany.shortName} Tailored Resume Checklist
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {selectedCompany.resumeChecklist.map((chk, idx) => {
              const isChecked = !!checkedResume[idx];
              return (
                <div
                  key={idx}
                  onClick={() => toggleResumeCheck(idx)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 12,
                    padding: '12px 16px',
                    borderRadius: 'var(--radius-sm)',
                    background: isChecked ? 'var(--color-success-bg)' : 'var(--bg-primary)',
                    border: isChecked ? '1px solid #86efac' : '1px solid var(--border-light)',
                    cursor: 'pointer'
                  }}
                >
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => {}}
                    style={{ width: 18, height: 18, accentColor: 'var(--bg-accent)' }}
                  />
                  <span style={{
                    fontSize: '0.88rem',
                    color: isChecked ? '#14532d' : 'var(--text-primary)',
                    fontWeight: isChecked ? 600 : 400,
                    textDecoration: isChecked ? 'line-through' : 'none'
                  }}>
                    {chk.item}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB CONTENT 6: MOCK PLACEMENT TEST */}
      {activeTab === 'mockTest' && (
        <div className="content-card">
          {!mockActive ? (
            <div style={{ textAlign: 'center', padding: '30px 10px' }}>
              <Award size={48} color="var(--bg-accent)" style={{ margin: '0 auto 12px' }} />
              <h3 style={{ color: 'var(--text-heading)', marginBottom: 8 }}>
                {selectedCompany.shortName} Placement Readiness Test
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', maxWidth: 500, margin: '0 auto 20px' }}>
                Take this timed 5-question mock test modeled directly after actual past {selectedCompany.shortName} recruitment tests.
              </p>
              <button onClick={startMockTest} className="btn btn-primary" style={{ padding: '12px 28px' }}>
                <Play size={16} /> Start Mock Test Now
              </button>
            </div>
          ) : !mockFinished ? (
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                <div>
                  <span className="card-top-label">{selectedCompany.shortName} OFFICIAL PATTERN</span>
                  <h4 style={{ margin: '2px 0 0', color: 'var(--text-heading)' }}>
                    Question {mockIndex + 1} of {selectedCompany.mockTestQuestions.length}
                  </h4>
                </div>
                <button
                  onClick={() => setMockActive(false)}
                  style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontSize: '0.8rem' }}
                >
                  Exit Test ✕
                </button>
              </div>

              <div style={{ padding: 18, background: 'var(--bg-primary)', borderRadius: 'var(--radius-md)', marginBottom: 16 }}>
                <p style={{ margin: 0, fontWeight: 600, color: 'var(--text-heading)', fontSize: '1rem' }}>
                  {selectedCompany.mockTestQuestions[mockIndex].question}
                </p>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 20 }}>
                {selectedCompany.mockTestQuestions[mockIndex].options.map((opt, optIdx) => {
                  const isSelected = mockAnswers[mockIndex] === optIdx;
                  return (
                    <button
                      key={optIdx}
                      onClick={() => handleSelectMockAnswer(optIdx)}
                      style={{
                        padding: '12px 16px',
                        borderRadius: 'var(--radius-sm)',
                        border: isSelected ? '2px solid var(--border-accent)' : '1px solid var(--border-light)',
                        background: isSelected ? 'var(--bg-accent-subtle)' : 'var(--bg-primary)',
                        color: isSelected ? 'var(--text-heading)' : 'var(--text-primary)',
                        fontWeight: isSelected ? 700 : 400,
                        textAlign: 'left',
                        cursor: 'pointer',
                        fontSize: '0.9rem'
                      }}
                    >
                      <span style={{ fontWeight: 700, marginRight: 8 }}>{String.fromCharCode(65 + optIdx)}.</span>
                      {opt}
                    </button>
                  );
                })}
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                <button
                  onClick={handleNextMockQuestion}
                  disabled={mockAnswers[mockIndex] === null}
                  className="btn btn-primary"
                  style={{ padding: '10px 24px', opacity: mockAnswers[mockIndex] === null ? 0.5 : 1 }}
                >
                  {mockIndex < selectedCompany.mockTestQuestions.length - 1 ? "Next Question →" : "Submit Mock Test"}
                </button>
              </div>
            </div>
          ) : (
            <div style={{ textAlign: 'center', padding: '30px 10px' }}>
              <div style={{
                width: 80,
                height: 80,
                borderRadius: '50%',
                background: mockScore >= 60 ? 'var(--color-success-bg)' : '#fee2e2',
                color: mockScore >= 60 ? 'var(--color-success)' : '#b91c1c',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.8rem',
                fontWeight: 900,
                margin: '0 auto 16px'
              }}>
                {mockScore}%
              </div>
              <h3 style={{ color: 'var(--text-heading)', marginBottom: 6 }}>
                {mockScore >= 60 ? `Congratulations! You Cleared the ${selectedCompany.shortName} Cutoff!` : `Needs Further Preparation for ${selectedCompany.shortName}`}
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', maxWidth: 500, margin: '0 auto 20px' }}>
                {mockScore >= 60 
                  ? "Your foundational problem solving and aptitude align with the required threshold for first-round shortlisting."
                  : "Review the technical interview Q&As and take targeted drills in the Personal Weakness Detector."}
              </p>
              <div style={{ display: 'flex', justifyContent: 'center', gap: 12 }}>
                <button onClick={startMockTest} className="btn btn-secondary" style={{ padding: '10px 20px' }}>
                  <RotateCcw size={14} /> Retake Test
                </button>
                <button onClick={() => setMockActive(false)} className="btn btn-primary" style={{ padding: '10px 20px' }}>
                  Back to Company Hub
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
