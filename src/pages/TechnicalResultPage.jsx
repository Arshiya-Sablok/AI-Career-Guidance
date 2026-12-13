import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { startTechnicalTest } from '../store/slices/assessmentSlice';
import confetti from 'canvas-confetti';
import { CheckCircle2, RotateCcw, Home, Sparkles, Code2, Brain } from 'lucide-react';

export default function TechnicalResultPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { score, wrongQuestions, totalQuestions, courseKey } = useSelector((state) => state.assessment.technical);
  const { user } = useSelector((state) => state.auth);

  const finalScore = score !== null ? score : 0;
  const wrongCount = wrongQuestions ? wrongQuestions.length : 0;
  const correctCount = totalQuestions - wrongCount;

  useEffect(() => {
    if (finalScore >= 60) {
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch (e) {}
    }
  }, [finalScore]);

  const handleRetake = () => {
    dispatch(startTechnicalTest(courseKey || user?.course || "CSE"));
    navigate('/assessments/technical');
  };

  return (
    <div style={{ maxWidth: 840, margin: '0 auto', paddingBottom: 60 }}>
      {/* Result Hero Box */}
      <div className="result-hero-box">
        <div className="result-badge-circle">
          <Code2 size={36} />
        </div>

        <span className="card-top-label">TECHNICAL ASSESSMENT COMPLETED</span>
        <h2 style={{ fontSize: '2.4rem', color: 'var(--text-heading)', marginBottom: 8 }}>
          Your Technical Results
        </h2>
        <p style={{ color: 'var(--text-secondary)', maxWidth: 500, margin: '0 auto' }}>
          Stream evaluated: <strong>{courseKey || user?.course || "CSE"}</strong>
        </p>

        {/* Score Ring / Display */}
        <div className="score-display-ring">
          {finalScore}
          <span> / 100</span>
        </div>

        {/* Stats Row */}
        <div className="result-breakdown-row">
          <div className="result-breakdown-item">
            <strong style={{ color: 'var(--color-success)' }}>{correctCount}</strong>
            <span>Correct</span>
          </div>
          <div className="result-breakdown-item">
            <strong style={{ color: wrongCount > 0 ? 'var(--color-danger)' : 'var(--text-heading)' }}>
              {wrongCount}
            </strong>
            <span>Wrong</span>
          </div>
          <div className="result-breakdown-item">
            <strong>{totalQuestions}</strong>
            <span>Total Questions</span>
          </div>
        </div>

        {/* Actions */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: 14, flexWrap: 'wrap' }}>
          <Link to="/dashboard" className="btn btn-primary" style={{ padding: '12px 24px' }}>
            <Home size={16} /> Go to Dashboard
          </Link>
          <button onClick={handleRetake} className="btn btn-secondary" style={{ padding: '12px 24px' }}>
            <RotateCcw size={16} /> Retake Test
          </button>
        </div>

        {/* Weakness Detector Integration */}
        <div style={{ marginTop: 24, padding: '14px 20px', background: 'var(--bg-accent-subtle)', borderRadius: 'var(--radius-md)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, textAlign: 'left' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <Brain size={24} color="var(--bg-accent)" style={{ flexShrink: 0 }} />
            <div>
              <strong style={{ color: 'var(--text-heading)', fontSize: '0.92rem', display: 'block' }}>
                Want deep topic-level insights?
              </strong>
              <small style={{ color: 'var(--text-secondary)' }}>
                Our Personal Weakness Detector breaks down your exact struggling sub-topics and gives targeted micro-drills.
              </small>
            </div>
          </div>
          <Link to="/weakness-detector" className="btn btn-primary" style={{ padding: '8px 18px', fontSize: '0.85rem', whiteSpace: 'nowrap' }}>
            Open Weakness Detector →
          </Link>
        </div>
      </div>

      {/* Review Mistakes Section */}
      <div style={{ marginTop: 40 }}>
        <div style={{ marginBottom: 20 }}>
          <span className="card-top-label">TECHNICAL ANALYSIS & EXPLANATIONS</span>
          <h3 style={{ fontSize: '1.6rem', color: 'var(--text-heading)', marginBottom: 6 }}>
            Review Your Mistakes
          </h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            Understand the concepts behind each question and improve your domain depth.
          </p>
        </div>

        {wrongQuestions.length === 0 ? (
          <div className="content-card" style={{ textAlign: 'center', padding: 40 }}>
            <Sparkles size={40} color="var(--color-warning)" style={{ margin: '0 auto 12px' }} />
            <h4 style={{ fontSize: '1.3rem', color: 'var(--text-heading)', marginBottom: 8 }}>
              🎉 Perfect Technical Score!
            </h4>
            <p style={{ color: 'var(--text-secondary)' }}>
              Exceptional domain mastery! You answered all {courseKey} technical questions correctly.
            </p>
          </div>
        ) : (
          wrongQuestions.map((item, index) => {
            const userChoiceText =
              item.userAnswer !== null && item.options[item.userAnswer] !== undefined
                ? item.options[item.userAnswer]
                : "Not Answered";
            const correctChoiceText = item.options[item.correctAnswer];

            return (
              <div key={index} className="mistake-card">
                <div className="mistake-meta">
                  <span>{item.category || "Domain Question"}</span>
                  <span style={{ color: 'var(--color-danger)' }}>Incorrect</span>
                </div>

                <div className="mistake-question">
                  {index + 1}. {item.question}
                </div>

                <div className="mistake-comparison">
                  <div>
                    <span style={{ display: 'block', fontSize: '0.75rem', color: 'var(--color-danger)', fontWeight: 700 }}>
                      YOUR ANSWER:
                    </span>
                    <strong style={{ color: 'var(--color-danger)' }}>{userChoiceText}</strong>
                  </div>

                  <div>
                    <span style={{ display: 'block', fontSize: '0.75rem', color: 'var(--color-success)', fontWeight: 700 }}>
                      CORRECT ANSWER:
                    </span>
                    <strong style={{ color: 'var(--color-success)' }}>{correctChoiceText}</strong>
                  </div>
                </div>

                {item.explanation && (
                  <div className="mistake-explanation">
                    <strong style={{ color: 'var(--text-heading)', display: 'block', marginBottom: 2 }}>
                      Technical Explanation:
                    </strong>
                    {item.explanation}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
