import React, { useState, useMemo } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { diagnoseTopics } from '../data/weaknessDetectorData';
import {
  Brain,
  AlertTriangle,
  CheckCircle2,
  BookOpen,
  Play,
  RotateCcw,
  Sparkles,
  ArrowRight,
  ExternalLink,
  Target,
  Zap,
  TrendingUp,
  Award
} from 'lucide-react';

export default function PersonalWeaknessDetectorPage() {
  const { aptitude, technical } = useSelector((state) => state.assessment);

  // Active micro-drill state
  const [activeDrillTopic, setActiveDrillTopic] = useState(null);
  const [drillIndex, setDrillIndex] = useState(0);
  const [drillAnswers, setDrillAnswers] = useState([]);
  const [drillCompleted, setDrillCompleted] = useState(false);
  const [drillScore, setDrillScore] = useState(0);

  // Locally practiced topics overrides
  const [practicedScores, setPracticedScores] = useState(() => {
    try {
      const saved = localStorage.getItem('practiced_topic_scores');
      return saved ? JSON.parse(saved) : {};
    } catch (e) {
      return {};
    }
  });

  // Calculate diagnosed topics
  const topics = useMemo(() => {
    const base = diagnoseTopics(
      aptitude.wrongQuestions || [],
      technical.wrongQuestions || [],
      aptitude.score,
      technical.score
    );

    // Apply any local drill upgrades
    return base.map(t => {
      if (practicedScores[t.id] !== undefined) {
        const upgraded = practicedScores[t.id];
        let status = "Strong";
        let statusClass = "status-strong";
        if (upgraded < 50) {
          status = "Needs Revision";
          statusClass = "status-critical";
        } else if (upgraded < 65) {
          status = "Needs Practice";
          statusClass = "status-warning";
        } else if (upgraded < 80) {
          status = "Improving";
          statusClass = "status-improving";
        }

        return {
          ...t,
          currentScore: upgraded,
          status,
          statusClass
        };
      }
      return t;
    });
  }, [aptitude.score, technical.score, aptitude.wrongQuestions, technical.wrongQuestions, practicedScores]);

  // Weak topics (score < 60)
  const weakTopics = topics.filter(t => t.currentScore < 60);
  const strongTopics = topics.filter(t => t.currentScore >= 75);

  const startDrill = (topic) => {
    setActiveDrillTopic(topic);
    setDrillIndex(0);
    setDrillAnswers(new Array(topic.drillQuestions.length).fill(null));
    setDrillCompleted(false);
    setDrillScore(0);
  };

  const handleSelectDrillAnswer = (optionIdx) => {
    const updated = [...drillAnswers];
    updated[drillIndex] = optionIdx;
    setDrillAnswers(updated);
  };

  const handleNextDrill = () => {
    if (drillIndex < activeDrillTopic.drillQuestions.length - 1) {
      setDrillIndex(drillIndex + 1);
    } else {
      // Finish drill
      let correct = 0;
      activeDrillTopic.drillQuestions.forEach((q, idx) => {
        if (drillAnswers[idx] === q.answer) correct++;
      });
      const pct = Math.round((correct / activeDrillTopic.drillQuestions.length) * 100);
      setDrillScore(pct);
      setDrillCompleted(true);

      // Boost mastery score
      const newScore = Math.min(95, Math.max(activeDrillTopic.currentScore, pct));
      const updatedScores = { ...practicedScores, [activeDrillTopic.id]: newScore };
      setPracticedScores(updatedScores);
      try {
        localStorage.setItem('practiced_topic_scores', JSON.stringify(updatedScores));
      } catch (e) {}
    }
  };

  const hasTakenAnyTest = aptitude.score !== null || technical.score !== null;

  return (
    <div style={{ maxWidth: 1100, margin: '0 auto', paddingBottom: 60 }}>
      {/* HERO BANNER */}
      <section className="dashboard-hero-banner" style={{ marginBottom: 24 }}>
        <div>
          <span className="card-top-label" style={{ color: '#ddd6fe' }}>PERSONAL WEAKNESS DETECTOR</span>
          <h2 style={{ fontSize: '1.8rem', marginBottom: 8 }}>Target Your Blind Spots & Weak Topics</h2>
          <p style={{ maxWidth: 650 }}>
            Standard tests give you a single percentage. FuturePath isolates the exact sub-topics where you lose marks,
            explains the underlying concepts, and provides targeted micro-drills to turn weaknesses into strengths.
          </p>
        </div>
      </section>

      {!hasTakenAnyTest && (
        <div className="content-card" style={{ marginBottom: 24, background: '#fef3c7', border: '1px solid #fde68a', display: 'flex', gap: 16, alignItems: 'center' }}>
          <AlertTriangle size={28} color="#b45309" style={{ flexShrink: 0 }} />
          <div style={{ flex: 1 }}>
            <h4 style={{ margin: '0 0 4px', color: '#92400e' }}>
              Showing Baseline Diagnostic Estimates
            </h4>
            <p style={{ margin: 0, fontSize: '0.85rem', color: '#78350f' }}>
              You haven't taken the full Aptitude or Technical tests yet. Take an assessment to calibrate your personalized weakness scores with 100% accuracy!
            </p>
          </div>
          <Link to="/assessments" className="btn btn-primary" style={{ whiteSpace: 'nowrap' }}>
            Take Test Now →
          </Link>
        </div>
      )}

      {/* QUICK STATUS OVERVIEW */}
      <div className="card-grid-4" style={{ marginBottom: 24 }}>
        <div className="content-card">
          <span className="card-top-label">PRIORITY FOCUS</span>
          <div style={{ fontSize: '1.4rem', fontWeight: 800, color: weakTopics.length > 0 ? '#b91c1c' : '#15803d', marginTop: 4 }}>
            {weakTopics.length} Topics
          </div>
          <small style={{ color: 'var(--text-muted)' }}>Need immediate revision</small>
        </div>

        <div className="content-card">
          <span className="card-top-label">CONFIRMED STRENGTHS</span>
          <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#15803d', marginTop: 4 }}>
            {strongTopics.length} Topics
          </div>
          <small style={{ color: 'var(--text-muted)' }}>Mastery ≥ 75%</small>
        </div>

        <div className="content-card">
          <span className="card-top-label">APTITUDE BENCHMARK</span>
          <div style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--text-heading)', marginTop: 4 }}>
            {aptitude.score !== null ? `${aptitude.score}%` : 'Not Taken'}
          </div>
          <small style={{ color: 'var(--text-muted)' }}>Overall cognitive score</small>
        </div>

        <div className="content-card">
          <span className="card-top-label">TECHNICAL BENCHMARK</span>
          <div style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--text-heading)', marginTop: 4 }}>
            {technical.score !== null ? `${technical.score}%` : 'Not Taken'}
          </div>
          <small style={{ color: 'var(--text-muted)' }}>Course domain score</small>
        </div>
      </div>

      {/* ACTIVE MICRO-DRILL MODAL / BOX */}
      {activeDrillTopic && (
        <div className="content-card" style={{ marginBottom: 24, border: '2px solid var(--border-accent)', background: 'var(--bg-card)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ fontSize: '1.4rem' }}>{activeDrillTopic.icon}</span>
              <div>
                <span className="card-top-label">TARGETED PRACTICE DRILL</span>
                <h3 style={{ margin: '2px 0 0', color: 'var(--text-heading)' }}>
                  {activeDrillTopic.name}
                </h3>
              </div>
            </div>
            <button
              onClick={() => setActiveDrillTopic(null)}
              style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontSize: '0.85rem' }}
            >
              Exit Drill ✕
            </button>
          </div>

          {!drillCompleted ? (
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: 8 }}>
                <span>Question {drillIndex + 1} of {activeDrillTopic.drillQuestions.length}</span>
                <span>Select the best answer</span>
              </div>

              <div style={{ padding: 18, background: 'var(--bg-primary)', borderRadius: 'var(--radius-md)', marginBottom: 16 }}>
                <p style={{ margin: 0, fontWeight: 600, color: 'var(--text-heading)', fontSize: '1rem' }}>
                  {activeDrillTopic.drillQuestions[drillIndex].question}
                </p>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 20 }}>
                {activeDrillTopic.drillQuestions[drillIndex].options.map((opt, optIdx) => {
                  const isSelected = drillAnswers[drillIndex] === optIdx;
                  return (
                    <button
                      key={optIdx}
                      onClick={() => handleSelectDrillAnswer(optIdx)}
                      style={{
                        padding: '12px 16px',
                        borderRadius: 'var(--radius-sm)',
                        border: isSelected ? '2px solid var(--border-accent)' : '1px solid var(--border-light)',
                        background: isSelected ? 'var(--bg-accent-subtle)' : 'var(--bg-primary)',
                        color: isSelected ? 'var(--text-heading)' : 'var(--text-primary)',
                        fontWeight: isSelected ? 700 : 400,
                        textAlign: 'left',
                        cursor: 'pointer',
                        fontSize: '0.9rem',
                        transition: 'all 0.15s ease'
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
                  onClick={handleNextDrill}
                  disabled={drillAnswers[drillIndex] === null}
                  className="btn btn-primary"
                  style={{ padding: '10px 24px', opacity: drillAnswers[drillIndex] === null ? 0.5 : 1 }}
                >
                  {drillIndex < activeDrillTopic.drillQuestions.length - 1 ? "Next Question →" : "Submit Drill Results"}
                </button>
              </div>
            </div>
          ) : (
            <div style={{ textAlign: 'center', padding: '20px 0' }}>
              <div style={{
                width: 72,
                height: 72,
                borderRadius: '50%',
                background: drillScore >= 65 ? 'var(--color-success-bg)' : '#fee2e2',
                color: drillScore >= 65 ? 'var(--color-success)' : '#b91c1c',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.6rem',
                fontWeight: 900,
                margin: '0 auto 14px'
              }}>
                {drillScore}%
              </div>
              <h3 style={{ color: 'var(--text-heading)', marginBottom: 6 }}>
                Drill Completed!
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', maxWidth: 450, margin: '0 auto 20px' }}>
                Your mastery score for <strong>{activeDrillTopic.name}</strong> has been updated to <strong>{Math.max(activeDrillTopic.currentScore, drillScore)}%</strong>!
              </p>
              <div style={{ display: 'flex', justifyContent: 'center', gap: 12 }}>
                <button
                  onClick={() => startDrill(activeDrillTopic)}
                  className="btn btn-secondary"
                  style={{ padding: '8px 18px', fontSize: '0.85rem' }}
                >
                  <RotateCcw size={14} /> Retry Drill
                </button>
                <button
                  onClick={() => setActiveDrillTopic(null)}
                  className="btn btn-primary"
                  style={{ padding: '8px 24px', fontSize: '0.85rem' }}
                >
                  Back to Weakness Dashboard
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* TOPIC BREAKDOWN MATRIX */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <span className="card-top-label">DIAGNOSTIC MATRIX</span>
            <h3 style={{ margin: '4px 0', color: 'var(--text-heading)' }}>
              Topic-Level Competency Breakdown
            </h3>
          </div>
        </div>

        {topics.map((t) => {
          const isCritical = t.currentScore < 50;
          const isWarning = t.currentScore >= 50 && t.currentScore < 65;
          const isImproving = t.currentScore >= 65 && t.currentScore < 80;
          const isStrong = t.currentScore >= 80;

          const badgeBg = isCritical ? '#fee2e2' : isWarning ? '#fef3c7' : isImproving ? 'var(--bg-accent-subtle)' : '#dcfce7';
          const badgeColor = isCritical ? '#991b1b' : isWarning ? '#92400e' : isImproving ? 'var(--bg-accent)' : '#15803d';

          return (
            <div
              key={t.id}
              className="content-card"
              style={{
                borderLeft: `4px solid ${badgeColor}`,
                display: 'flex',
                flexDirection: 'column',
                gap: 14
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12 }}>
                <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
                  <span style={{ fontSize: '1.6rem' }}>{t.icon}</span>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <h4 style={{ margin: 0, fontSize: '1.05rem', color: 'var(--text-heading)' }}>
                        {t.name}
                      </h4>
                      <span style={{
                        fontSize: '0.72rem',
                        fontWeight: 700,
                        padding: '2px 8px',
                        borderRadius: 'var(--radius-full)',
                        background: badgeBg,
                        color: badgeColor
                      }}>
                        {t.status}
                      </span>
                    </div>
                    <small style={{ color: 'var(--text-muted)' }}>{t.domain}</small>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '1.25rem', fontWeight: 800, color: badgeColor }}>
                      {t.currentScore}%
                    </div>
                    <small style={{ color: 'var(--text-muted)', fontSize: '0.7rem' }}>Topic Mastery</small>
                  </div>
                  <button
                    onClick={() => startDrill(t)}
                    className="btn btn-primary"
                    style={{ padding: '8px 16px', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: 6 }}
                  >
                    <Play size={14} /> Practice Drill
                  </button>
                </div>
              </div>

              <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                {t.description}
              </p>

              <div style={{ padding: '8px 12px', background: 'var(--bg-primary)', borderRadius: 'var(--radius-sm)', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                💡 <strong>Why Interviewers Test This:</strong> {t.whyItMatters}
              </div>

              {/* Curated Resources */}
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center', paddingTop: 6 }}>
                <span style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--text-muted)' }}>
                  CURATED STUDY GUIDES:
                </span>
                {t.resources.map((res, ridx) => (
                  <a
                    key={ridx}
                    href={res.url}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      fontSize: '0.75rem',
                      fontWeight: 600,
                      color: 'var(--bg-accent)',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 4,
                      textDecoration: 'none',
                      background: 'var(--bg-card)',
                      padding: '4px 10px',
                      borderRadius: 'var(--radius-full)',
                      border: '1px solid var(--border-light)'
                    }}
                  >
                    {res.title} <ExternalLink size={12} />
                  </a>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
