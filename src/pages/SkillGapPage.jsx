import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { BarChart3, AlertCircle, CheckCircle, ArrowRight, BookOpen } from 'lucide-react';

export default function SkillGapPage() {
  const { user } = useSelector((state) => state.auth);
  const { targetCareer, careerDetails, readinessPercentage } = useSelector((state) => state.career);
  const { aptitude, technical } = useSelector((state) => state.assessment);

  const skills = careerDetails?.requiredSkills || [];

  return (
    <div>
      <div style={{ marginBottom: 32 }}>
        <span className="card-top-label">INDUSTRY BENCHMARK</span>
        <h2 style={{ fontSize: '2.2rem', color: 'var(--text-heading)', marginBottom: 8 }}>
          Skill Gap Analysis
        </h2>
        <p style={{ color: 'var(--text-secondary)', maxWidth: 650 }}>
          Detailed comparison of your current academic capabilities vs. market prerequisites for{' '}
          <strong>{targetCareer}</strong>.
        </p>
      </div>

      {/* Summary Banner */}
      <div className="content-card" style={{ marginBottom: 24, padding: 28, background: 'var(--bg-card)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 20 }}>
          <div>
            <span className="card-top-label">OVERALL ALIGNMENT</span>
            <h3 style={{ fontSize: '1.6rem', color: 'var(--text-heading)' }}>
              {targetCareer} Readiness: {readinessPercentage}%
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', marginTop: 4 }}>
              Aptitude Score: {aptitude.score !== null ? `${aptitude.score}%` : 'Not completed'} •{' '}
              Technical Domain: {technical.score !== null ? `${technical.score}%` : 'Not completed'}
            </p>
          </div>

          <Link to="/courses" className="btn btn-primary">
            Explore Courses to Close Gaps <ArrowRight size={16} />
          </Link>
        </div>
      </div>

      {/* Skills Matrix */}
      <div className="content-card">
        <span className="card-top-label">COMPETENCY BREAKDOWN</span>
        <h3 style={{ marginBottom: 20 }}>Required Skill Evaluation</h3>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {skills.map((skill, index) => {
            const hasSkill = (user?.skills || []).some(
              (s) => s.toLowerCase().includes(skill.name.toLowerCase().split(' ')[0])
            );
            const baseLevel = hasSkill ? 75 : 45;
            const currentLevel = Math.min(100, baseLevel + (technical.score ? Math.round(technical.score * 0.15) : 0));
            const gap = Math.max(0, skill.requiredLevel - currentLevel);

            return (
              <div
                key={index}
                style={{
                  background: 'var(--bg-primary)',
                  padding: '16px 20px',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid var(--border-light)'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                  <div>
                    <strong style={{ fontSize: '1rem', color: 'var(--text-heading)', marginRight: 10 }}>
                      {skill.name}
                    </strong>
                    <span className="badge badge-primary">{skill.category}</span>
                  </div>

                  <div style={{ fontSize: '0.85rem' }}>
                    <span style={{ color: 'var(--text-muted)' }}>Required: </span>
                    <strong style={{ color: 'var(--text-heading)' }}>{skill.requiredLevel}%</strong>
                    <span style={{ margin: '0 8px', color: 'var(--border-light)' }}>|</span>
                    <span style={{ color: 'var(--text-muted)' }}>Current: </span>
                    <strong style={{ color: currentLevel >= skill.requiredLevel ? 'var(--color-success)' : 'var(--color-warning)' }}>
                      {currentLevel}%
                    </strong>
                  </div>
                </div>

                {/* Progress bar comparison */}
                <div style={{ position: 'relative', height: 8, background: 'var(--border-light)', borderRadius: 4, overflow: 'hidden' }}>
                  <div
                    style={{
                      height: '100%',
                      width: `${currentLevel}%`,
                      backgroundColor: currentLevel >= skill.requiredLevel ? 'var(--color-success)' : 'var(--bg-accent)',
                      borderRadius: 4
                    }}
                  />
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 8, fontSize: '0.75rem' }}>
                  <span style={{ color: 'var(--text-muted)' }}>
                    Priority: <strong>{skill.priority}</strong>
                  </span>
                  {gap > 0 ? (
                    <span style={{ color: 'var(--color-warning)', fontWeight: 600 }}>
                      Skill Gap: {gap}% deficit — Recommended for study
                    </span>
                  ) : (
                    <span style={{ color: 'var(--color-success)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 4 }}>
                      <CheckCircle size={12} /> Target Met
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
