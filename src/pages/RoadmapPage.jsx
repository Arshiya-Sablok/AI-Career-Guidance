import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { toggleRoadmapStep } from '../store/slices/careerSlice';
import { CheckCircle2, Circle, Map, Sparkles, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function RoadmapPage() {
  const dispatch = useDispatch();
  const { targetCareer, roadmapMilestones, readinessPercentage } = useSelector((state) => state.career);

  const completedCount = roadmapMilestones.filter((m) => m.completed).length;
  const totalCount = roadmapMilestones.length;
  const progressPercent = Math.round((completedCount / (totalCount || 1)) * 100);

  return (
    <div>
      <div style={{ marginBottom: 32 }}>
        <span className="card-top-label">STEP-BY-STEP CURRICULUM</span>
        <h2 style={{ fontSize: '2.2rem', color: 'var(--text-heading)', marginBottom: 8 }}>
          Learning Roadmap: {targetCareer}
        </h2>
        <p style={{ color: 'var(--text-secondary)', maxWidth: 650 }}>
          Follow this structured roadmap step-by-step to progress from student level to job-ready engineering competence.
        </p>
      </div>

      {/* Progress Card */}
      <div className="content-card" style={{ marginBottom: 28, padding: 28 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <div>
            <span className="card-top-label">ROADMAP COMPLETION</span>
            <h3 style={{ fontSize: '1.4rem' }}>
              {completedCount} of {totalCount} Milestones Finished ({progressPercent}%)
            </h3>
          </div>
          <div className="badge badge-success" style={{ fontSize: '0.85rem', padding: '6px 14px' }}>
            Readiness: {readinessPercentage}%
          </div>
        </div>

        <div className="progress-track" style={{ height: 10, margin: '14px 0 0' }}>
          <div className="progress-bar-fill" style={{ width: `${progressPercent}%` }} />
        </div>
      </div>

      {/* Milestones Vertical Timeline */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {roadmapMilestones.map((step, index) => {
          const stepNum = String(index + 1).padStart(2, '0');

          return (
            <div
              key={step.id}
              onClick={() => dispatch(toggleRoadmapStep(step.id))}
              className="content-card"
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: 20,
                cursor: 'pointer',
                borderLeft: step.completed ? '6px solid var(--color-success)' : '6px solid var(--border-light)',
                backgroundColor: step.completed ? 'var(--bg-pill)' : 'var(--bg-card)',
                transition: 'all 0.2s ease'
              }}
            >
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: '50%',
                  backgroundColor: step.completed ? 'var(--color-success)' : 'var(--bg-primary)',
                  color: step.completed ? '#ffffff' : 'var(--text-heading)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 700,
                  fontSize: '1rem',
                  flexShrink: 0
                }}
              >
                {step.completed ? <CheckCircle2 size={22} /> : stepNum}
              </div>

              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                  <h3
                    style={{
                      fontSize: '1.2rem',
                      color: 'var(--text-heading)',
                      textDecoration: step.completed ? 'line-through' : 'none'
                    }}
                  >
                    Phase {stepNum}: {step.title}
                  </h3>
                  <span
                    className={`badge ${step.completed ? 'badge-success' : 'badge-primary'}`}
                    style={{ fontSize: '0.72rem' }}
                  >
                    {step.completed ? 'Completed' : 'Pending Action'}
                  </span>
                </div>

                <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: 1.5 }}>
                  {step.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      <div style={{ textAlign: 'center', marginTop: 40 }}>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: 14 }}>
          Looking for structured study material to complete these milestones?
        </p>
        <Link to="/courses" className="btn btn-primary" style={{ padding: '12px 28px' }}>
          Browse Course Library <ArrowRight size={16} />
        </Link>
      </div>
    </div>
  );
}
