import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { Brain, Code2, Clock, CheckSquare, Award, ArrowRight, RotateCcw } from 'lucide-react';

export default function AssessmentsPage() {
  const { user } = useSelector((state) => state.auth);
  const { aptitude, technical } = useSelector((state) => state.assessment);

  return (
    <div>
      <div style={{ marginBottom: 32 }}>
        <span className="card-top-label">DISCOVER YOUR STRENGTHS</span>
        <h2 style={{ fontSize: '2.2rem', color: 'var(--text-heading)', marginBottom: 8 }}>
          Assess your skills and abilities.
        </h2>
        <p style={{ color: 'var(--text-secondary)', maxWidth: 640 }}>
          Complete both assessments to help our AI engine benchmark your skills, highlight your gaps,
          and recommend personalized career paths and learning roadmaps.
        </p>
      </div>

      <div className="card-grid-2">
        {/* Aptitude Card */}
        <div className="content-card" style={{ padding: 32 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 16 }}>
            <div className="card-icon-bubble" style={{ width: 50, height: 50, borderRadius: 'var(--radius-md)' }}>
              <Brain size={26} />
            </div>
            <div>
              <span className="card-top-label">COGNITIVE BENCHMARK</span>
              <h3>Aptitude Test</h3>
            </div>
          </div>

          <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginBottom: 24, minHeight: 48 }}>
            Evaluates your logical reasoning, numerical ability, verbal reasoning, and analytical problem-solving skills under timed conditions.
          </p>

          <div style={{
            display: 'flex',
            gap: 16,
            background: 'var(--bg-primary)',
            padding: '12px 16px',
            borderRadius: 'var(--radius-sm)',
            fontSize: '0.82rem',
            color: 'var(--text-heading)',
            fontWeight: 600,
            marginBottom: 24
          }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <CheckSquare size={16} color="var(--text-muted)" /> 10 Questions
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <Clock size={16} color="var(--text-muted)" /> 10 Minutes
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <Award size={16} color="var(--text-muted)" /> 100 Points
            </span>
          </div>

          {aptitude.score !== null ? (
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span className="badge badge-success">Completed</span>
                <strong style={{ fontSize: '1.2rem', color: 'var(--text-heading)' }}>
                  Score: {aptitude.score}%
                </strong>
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <Link to="/assessments/aptitude/result" className="btn btn-secondary">
                  View Results
                </Link>
                <Link to="/assessments/aptitude" className="btn btn-primary">
                  Retake Test <RotateCcw size={14} />
                </Link>
              </div>
            </div>
          ) : (
            <Link
              to="/assessments/aptitude"
              className="btn btn-primary"
              style={{ width: '100%', padding: '12px', fontSize: '0.95rem' }}
            >
              Start Aptitude Test <ArrowRight size={16} />
            </Link>
          )}
        </div>

        {/* Technical Card */}
        <div className="content-card" style={{ padding: 32 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 16 }}>
            <div className="card-icon-bubble" style={{ width: 50, height: 50, borderRadius: 'var(--radius-md)' }}>
              <Code2 size={26} />
            </div>
            <div>
              <span className="card-top-label">DOMAIN COMPETENCY</span>
              <h3>Technical Test ({user?.course || "CSE"})</h3>
            </div>
          </div>

          <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginBottom: 24, minHeight: 48 }}>
            Curated questions reflecting core industry standards for your selected degree stream: {user?.degree || "Engineering"}.
          </p>

          <div style={{
            display: 'flex',
            gap: 16,
            background: 'var(--bg-primary)',
            padding: '12px 16px',
            borderRadius: 'var(--radius-sm)',
            fontSize: '0.82rem',
            color: 'var(--text-heading)',
            fontWeight: 600,
            marginBottom: 24
          }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <CheckSquare size={16} color="var(--text-muted)" /> 10 Questions
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <Clock size={16} color="var(--text-muted)" /> 15 Minutes
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <Award size={16} color="var(--text-muted)" /> 100 Points
            </span>
          </div>

          {technical.score !== null ? (
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span className="badge badge-success">Completed</span>
                <strong style={{ fontSize: '1.2rem', color: 'var(--text-heading)' }}>
                  Score: {technical.score}%
                </strong>
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <Link to="/assessments/technical/result" className="btn btn-secondary">
                  View Results
                </Link>
                <Link to="/assessments/technical" className="btn btn-primary">
                  Retake Test <RotateCcw size={14} />
                </Link>
              </div>
            </div>
          ) : (
            <Link
              to="/assessments/technical"
              className="btn btn-primary"
              style={{ width: '100%', padding: '12px', fontSize: '0.95rem' }}
            >
              Start Technical Test ({user?.course || "CSE"}) <ArrowRight size={16} />
            </Link>
          )}
        </div>
      </div>

      {/* WEAKNESS DETECTOR & COMPANY PREP ACCELERATOR CARD */}
      <div style={{ marginTop: 28, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 16 }}>
        <div className="content-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', borderLeft: '4px solid #b91c1c' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
              <span className="card-top-label" style={{ color: '#b91c1c' }}>DIAGNOSTIC ENGINE</span>
            </div>
            <h3 style={{ margin: '0 0 6px', color: 'var(--text-heading)' }}>
              Personal Weakness Detector
            </h3>
            <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
              Don't just settle for an overall score. Uncover exactly which topics (OOP, Loops, SQL, Quant) need practice and take 3-question targeted micro-drills.
            </p>
          </div>
          <div style={{ marginTop: 16 }}>
            <Link to="/weakness-detector" className="btn btn-primary" style={{ padding: '8px 18px', fontSize: '0.85rem' }}>
              Launch Weakness Detector →
            </Link>
          </div>
        </div>

        <div className="content-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', borderLeft: '4px solid var(--bg-accent)' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
              <span className="card-top-label" style={{ color: 'var(--bg-accent)' }}>CAMPUS RECRUITMENT</span>
            </div>
            <h3 style={{ margin: '0 0 6px', color: 'var(--text-heading)' }}>
              Company-Specific Placement Prep
            </h3>
            <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
              Taking placement tests for TCS, Infosys, Capgemini, or Amazon? Practice with verified test patterns and timed mock placement exams.
            </p>
          </div>
          <div style={{ marginTop: 16 }}>
            <Link to="/company-prep" className="btn btn-secondary" style={{ padding: '8px 18px', fontSize: '0.85rem' }}>
              Select Target Company →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
