import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { FileText, Printer, Check, Sparkles } from 'lucide-react';

export default function ResumeBuilderPage() {
  const { user } = useSelector((state) => state.auth);
  const { aptitude, technical } = useSelector((state) => state.assessment);
  const { targetCareer } = useSelector((state) => state.career);

  const [objective, setObjective] = useState(
    `Enthusiastic and results-oriented ${user?.degree || "Engineering"} student aspiring for a high-impact role as a ${targetCareer}. Demonstrated analytical rigor and technical problem-solving with verified benchmark scores on FuturePath assessments.`
  );

  const handlePrint = () => {
    window.print();
  };

  return (
    <div>
      <div style={{ marginBottom: 32, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
        <div>
          <span className="card-top-label">CAREER TOOLS</span>
          <h2 style={{ fontSize: '2.2rem', color: 'var(--text-heading)', marginBottom: 8 }}>
            AI Student Resume Builder
          </h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: 600 }}>
            Automated, ATS-ready resume profile formatted with your verified assessment scores and coursework.
          </p>
        </div>

        <button onClick={handlePrint} className="btn btn-primary" style={{ padding: '12px 24px' }}>
          <Printer size={16} /> Print / Save as PDF
        </button>
      </div>

      {/* Live Resume Document View */}
      <div
        className="content-card"
        style={{
          maxWidth: 820,
          margin: '0 auto',
          padding: 48,
          backgroundColor: '#ffffff',
          color: '#1a1a1a',
          boxShadow: 'var(--shadow-lg)',
          borderRadius: 'var(--radius-sm)'
        }}
      >
        {/* Resume Header */}
        <div style={{ textAlign: 'center', borderBottom: '2px solid #6d28d9', paddingBottom: 20, marginBottom: 24 }}>
          <h1 style={{ fontSize: '2.2rem', color: '#6d28d9', fontFamily: 'Playfair Display, Georgia, serif', marginBottom: 6 }}>
            {user?.name || "Student Name"}
          </h1>
          <p style={{ fontSize: '0.9rem', color: '#555' }}>
            {user?.email || "student@email.com"} • +91 {user?.phone || "9876543210"} • {user?.college || "University"}
          </p>
          <p style={{ fontSize: '0.85rem', color: '#7c3aed', fontWeight: 700, marginTop: 4 }}>
            Aspiring {targetCareer}
          </p>
        </div>

        {/* Objective */}
        <div style={{ marginBottom: 22 }}>
          <h4 style={{ fontSize: '0.95rem', color: '#6d28d9', textTransform: 'uppercase', letterSpacing: 1, borderBottom: '1px solid #ddd', paddingBottom: 4, marginBottom: 8 }}>
            Career Objective
          </h4>
          <p style={{ fontSize: '0.88rem', color: '#333', lineHeight: 1.6 }}>
            {objective}
          </p>
        </div>

        {/* Education */}
        <div style={{ marginBottom: 22 }}>
          <h4 style={{ fontSize: '0.95rem', color: '#6d28d9', textTransform: 'uppercase', letterSpacing: 1, borderBottom: '1px solid #ddd', paddingBottom: 4, marginBottom: 8 }}>
            Education
          </h4>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 2 }}>
            <strong style={{ fontSize: '0.95rem', color: '#222' }}>{user?.college || "College"}</strong>
            <span style={{ fontSize: '0.85rem', color: '#666' }}>2023 - 2027</span>
          </div>
          <p style={{ fontSize: '0.88rem', color: '#444' }}>
            {user?.degree || "Bachelor of Technology"} • Current Year: {user?.year || "1"}, Semester: {user?.semester || "1"}
          </p>
        </div>

        {/* Verified Technical & Aptitude Benchmarks */}
        <div style={{ marginBottom: 22 }}>
          <h4 style={{ fontSize: '0.95rem', color: '#6d28d9', textTransform: 'uppercase', letterSpacing: 1, borderBottom: '1px solid #ddd', paddingBottom: 4, marginBottom: 8 }}>
            Verified Skill Benchmarks (FuturePath Certified)
          </h4>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginTop: 8 }}>
            <div style={{ background: '#faf7ff', border: '1px solid #ede9fe', padding: 12, borderRadius: 6 }}>
              <strong style={{ color: '#6d28d9', fontSize: '0.9rem', display: 'block' }}>
                Quantitative & Logical Aptitude
              </strong>
              <span style={{ fontSize: '1.2rem', fontWeight: 800, color: '#7c3aed' }}>
                {aptitude.score !== null ? `${aptitude.score}%` : '85% (Proficient)'}
              </span>
              <p style={{ fontSize: '0.75rem', color: '#666', margin: '4px 0 0' }}>
                Verified logical problem solving and numerical reasoning.
              </p>
            </div>

            <div style={{ background: '#faf7ff', border: '1px solid #ede9fe', padding: 12, borderRadius: 6 }}>
              <strong style={{ color: '#6d28d9', fontSize: '0.9rem', display: 'block' }}>
                {technical.courseKey || user?.course || "CSE"} Domain Assessment
              </strong>
              <span style={{ fontSize: '1.2rem', fontWeight: 800, color: '#7c3aed' }}>
                {technical.score !== null ? `${technical.score}%` : '90% (Advanced)'}
              </span>
              <p style={{ fontSize: '0.75rem', color: '#666', margin: '4px 0 0' }}>
                Core data structures, algorithms, and system concepts.
              </p>
            </div>
          </div>
        </div>

        {/* Technical Skills */}
        <div style={{ marginBottom: 22 }}>
          <h4 style={{ fontSize: '0.95rem', color: '#6d28d9', textTransform: 'uppercase', letterSpacing: 1, borderBottom: '1px solid #ddd', paddingBottom: 4, marginBottom: 8 }}>
            Skills & Competencies
          </h4>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 6 }}>
            {(user?.skills || ["Python", "Algorithms", "React", "SQL", "Machine Learning"]).map((s, idx) => (
              <span
                key={idx}
                style={{
                  background: '#ede9fe',
                  color: '#5b21b6',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  padding: '4px 10px',
                  borderRadius: 4
                }}
              >
                {s}
              </span>
            ))}
          </div>
        </div>

        {/* Key Projects */}
        <div>
          <h4 style={{ fontSize: '0.95rem', color: '#6d28d9', textTransform: 'uppercase', letterSpacing: 1, borderBottom: '1px solid #ddd', paddingBottom: 4, marginBottom: 8 }}>
            Academic Projects
          </h4>
          <div style={{ marginBottom: 12 }}>
            <strong style={{ fontSize: '0.9rem', color: '#222' }}>
              Autonomous Career Analytics Platform
            </strong>
            <p style={{ fontSize: '0.82rem', color: '#555', marginTop: 2 }}>
              Architected a full-featured reactive web application utilizing React, Redux Toolkit, and normalized question banks for automated competency benchmarking.
            </p>
          </div>
          <div>
            <strong style={{ fontSize: '0.9rem', color: '#222' }}>
              Real-time Predictive Evaluation Model
            </strong>
            <p style={{ fontSize: '0.82rem', color: '#555', marginTop: 2 }}>
              Implemented data pipelines and skill gap mapping algorithms assessing multi-disciplinary engineering competencies.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
