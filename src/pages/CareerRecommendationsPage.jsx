import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { setTargetCareer } from '../store/slices/careerSlice';
import { careerProfiles } from '../data/careerData';
import { Target, Check, Sparkles, TrendingUp, DollarSign, ArrowRight, Compass } from 'lucide-react';

export default function CareerRecommendationsPage() {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { targetCareer } = useSelector((state) => state.career);
  const { aptitude, technical } = useSelector((state) => state.assessment);

  const careersList = Object.values(careerProfiles);

  const handleSelectCareer = (title) => {
    dispatch(setTargetCareer(title));
  };

  return (
    <div>
      <div style={{ marginBottom: 32 }}>
        <span className="card-top-label">AI CAREER GUIDANCE</span>
        <h2 style={{ fontSize: '2.2rem', color: 'var(--text-heading)', marginBottom: 8 }}>
          Career Recommendations
        </h2>
        <p style={{ color: 'var(--text-secondary)', maxWidth: 650 }}>
          High-demand industry roles analyzed based on your enrolled course ({user?.course || "CSE"}),
          aptitude benchmarks, and technical assessment performance.
        </p>
      </div>

      <div className="card-grid-2">
        {careersList.map((career) => {
          const isSelected = targetCareer === career.title;

          return (
            <div
              key={career.title}
              className="content-card"
              style={{
                border: isSelected ? '2px solid var(--border-accent)' : '1px solid var(--border-light)',
                boxShadow: isSelected ? 'var(--shadow-md)' : 'var(--shadow-sm)',
                display: 'flex',
                flexDirection: 'column'
              }}
            >
              <div className="card-top" style={{ marginBottom: 12 }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                    <span className="badge badge-primary">{career.stream} Stream</span>
                    {isSelected && (
                      <span className="badge badge-success">
                        <Check size={12} /> Active Target
                      </span>
                    )}
                  </div>
                  <h3>{career.title}</h3>
                </div>
                <div className="card-icon-bubble">
                  <Target size={22} />
                </div>
              </div>

              {/* Stats badges */}
              <div style={{ display: 'flex', gap: 12, margin: '12px 0 16px' }}>
                <div style={{
                  background: 'var(--bg-primary)',
                  padding: '8px 14px',
                  borderRadius: 'var(--radius-sm)',
                  fontSize: '0.8rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6
                }}>
                  <TrendingUp size={14} color="var(--color-success)" />
                  <span>Demand: <strong>{career.demand}</strong></span>
                </div>

                <div style={{
                  background: 'var(--bg-primary)',
                  padding: '8px 14px',
                  borderRadius: 'var(--radius-sm)',
                  fontSize: '0.8rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6
                }}>
                  <DollarSign size={14} color="var(--color-warning)" />
                  <span>Avg Package: <strong>{career.avgSalary}</strong></span>
                </div>
              </div>

              {/* Required Core Skills */}
              <div style={{ marginBottom: 20 }}>
                <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', display: 'block', marginBottom: 8 }}>
                  CORE SKILLS REQUIRED:
                </span>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {career.requiredSkills.slice(0, 5).map((skill, i) => (
                    <span
                      key={i}
                      style={{
                        background: 'var(--bg-pill)',
                        color: 'var(--text-heading)',
                        fontSize: '0.75rem',
                        padding: '4px 10px',
                        borderRadius: 'var(--radius-full)',
                        fontWeight: 600
                      }}
                    >
                      {skill.name}
                    </span>
                  ))}
                </div>
              </div>

              {/* Selection Button */}
              <button
                onClick={() => handleSelectCareer(career.title)}
                className={`btn ${isSelected ? 'btn-secondary' : 'btn-primary'}`}
                style={{ width: '100%', marginTop: 'auto' }}
              >
                {isSelected ? (
                  <>
                    <Check size={16} /> Selected as Current Target
                  </>
                ) : (
                  <>
                    Set as Target Career <ArrowRight size={16} />
                  </>
                )}
              </button>
            </div>
          );
        })}
      </div>

      {/* DISCOVER MORE TOOLS */}
      <div style={{ marginTop: 28, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 16 }}>
        <div className="content-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', borderLeft: '4px solid var(--bg-accent)' }}>
          <div>
            <span className="card-top-label" style={{ color: 'var(--bg-accent)' }}>REALITY CHECK</span>
            <h3 style={{ margin: '4px 0 6px', color: 'var(--text-heading)' }}>
              Career Reality Checker
            </h3>
            <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
              Wondering what these jobs actually look like day-to-day? Check out hourly schedules, common myths vs industry realities, and first 90-day responsibilities.
            </p>
          </div>
          <div style={{ marginTop: 16 }}>
            <Link to="/career-reality-checker" className="btn btn-primary" style={{ padding: '8px 18px', fontSize: '0.85rem' }}>
              Inspect Career Realities →
            </Link>
          </div>
        </div>

        <div className="content-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', borderLeft: '4px solid #b45309' }}>
          <div>
            <span className="card-top-label" style={{ color: '#b45309' }}>EXPLORE WHAT-IF SCENARIOS</span>
            <h3 style={{ margin: '4px 0 6px', color: 'var(--text-heading)' }}>
              Career What-If Simulator
            </h3>
            <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
              "What if I learn Python and SQL?" Play with our interactive skill sandbox to discover transferable skills and simulate how new technologies unlock career paths.
            </p>
          </div>
          <div style={{ marginTop: 16 }}>
            <Link to="/what-if-simulator" className="btn btn-secondary" style={{ padding: '8px 18px', fontSize: '0.85rem' }}>
              Launch What-If Simulator →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
