import React, { useMemo, useState } from 'react';
import '../../css/startInterview.css';
import { useNavigate, useLocation } from 'react-router-dom';
import confetti from 'canvas-confetti';
import {
  Send,
  ArrowLeft,
  Bot,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  RotateCcw,
  Target,
  Award,
  Lightbulb
} from 'lucide-react';
import {
  buildInterviewQuestions,
  evaluateInterviewAnswers
} from '../utils/interviewEvaluator';

function StartInterviewPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const details = location.state || {
    role: 'Web Developer',
    level: 'Intermediate',
    type: 'Technical + HR',
    duration: '20'
  };

  const questions = useMemo(() => buildInterviewQuestions(details), [details]);

  const [questionIndex, setQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState(() => questions.map(() => ''));
  const [currentAnswer, setCurrentAnswer] = useState('');
  const [evaluation, setEvaluation] = useState(null);

  const currentQuestion = questions[questionIndex];
  const wordCount = currentAnswer.trim() ? currentAnswer.trim().split(/\s+/).length : 0;

  const handlePrevious = () => {
    if (questionIndex === 0) return;
    const updated = [...answers];
    updated[questionIndex] = currentAnswer;
    setAnswers(updated);
    const prevIdx = questionIndex - 1;
    setQuestionIndex(prevIdx);
    setCurrentAnswer(updated[prevIdx] || '');
  };

  const handleNext = () => {
    const updated = [...answers];
    updated[questionIndex] = currentAnswer.trim();
    setAnswers(updated);

    if (questionIndex < questions.length - 1) {
      const nextIdx = questionIndex + 1;
      setQuestionIndex(nextIdx);
      setCurrentAnswer(updated[nextIdx] || '');
    } else {
      const result = evaluateInterviewAnswers(questions, updated, details);
      setEvaluation(result);
      if (result.atsScore >= 70) {
        try {
          confetti({ particleCount: 75, spread: 65, origin: { y: 0.6 } });
        } catch (e) {}
      }
    }
  };

  const handleRetake = () => {
    setAnswers(questions.map(() => ''));
    setCurrentAnswer('');
    setQuestionIndex(0);
    setEvaluation(null);
  };

  if (evaluation) {
    const scoreColor =
      evaluation.atsScore >= 75
        ? 'var(--color-success)'
        : evaluation.atsScore >= 50
          ? 'var(--color-warning)'
          : 'var(--color-danger)';

    return (
      <div className="start-interview-page">
        <div className="interview-topbar">
          <button onClick={() => navigate('/mock-interview')}>
            <ArrowLeft size={18} /> New Interview
          </button>
          <h2>Interview Evaluation & ATS Report</h2>
          <span>{details.role} • {details.level}</span>
        </div>

        <div className="interview-result-container">
          {/* SCORE HERO */}
          <div className="interview-score-hero">
            <div className="interview-score-circle" style={{ borderColor: scoreColor }}>
              <strong style={{ color: scoreColor }}>{evaluation.atsScore}%</strong>
              <span>ATS Score</span>
            </div>

            <div className="interview-score-summary">
              <span className="interview-grade-pill">{evaluation.grade}</span>
              <h2>Your Mock Interview Score: {evaluation.atsScore} / 100</h2>
              <p>
                Evaluated across keyword alignment for <strong>{details.role}</strong>, answer structure,
                technical depth, and measurable impact across all {questions.length} questions.
              </p>
              <div className="interview-result-actions">
                <button type="button" className="submit-answer-btn" onClick={handleRetake}>
                  <RotateCcw size={16} /> Retake Interview
                </button>
                <button
                  type="button"
                  className="secondary-interview-btn"
                  onClick={() => navigate('/mock-interview')}
                >
                  Change Role / Settings
                </button>
              </div>
            </div>
          </div>

          {/* 4 ATS BREAKDOWN METRICS */}
          <div className="interview-breakdown-grid">
            {[
              { label: 'ATS Keyword Match', value: evaluation.breakdown.keywordMatchScore },
              { label: 'Clarity & Structure', value: evaluation.breakdown.clarityScore },
              { label: 'Technical Depth', value: evaluation.breakdown.depthScore },
              { label: 'Impact & Metrics', value: evaluation.breakdown.impactScore }
            ].map((metric) => (
              <div className="interview-metric-card" key={metric.label}>
                <div className="interview-metric-head">
                  <span>{metric.label}</span>
                  <strong>{metric.value}%</strong>
                </div>
                <div className="interview-metric-bar">
                  <div style={{ width: `${metric.value}%` }} />
                </div>
              </div>
            ))}
          </div>

          {/* STRENGTHS & IMPROVEMENTS */}
          <div className="interview-feedback-grid">
            <div className="interview-feedback-card">
              <h3><CheckCircle2 size={19} color="var(--color-success)" /> What You Did Well</h3>
              <ul>
                {evaluation.strengths.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="interview-feedback-card">
              <h3><Lightbulb size={19} color="var(--color-warning)" /> How You Can Do Better</h3>
              <ul>
                {evaluation.recommendations.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* QUESTION-BY-QUESTION BREAKDOWN */}
          <div className="interview-review-section">
            <h3><Target size={20} /> Question-by-Question Analysis</h3>
            <div className="interview-review-list">
              {evaluation.perQuestion.map((item, idx) => (
                <div className="interview-review-card" key={idx}>
                  <div className="interview-review-top">
                    <div>
                      <span className="interview-q-badge">
                        Q{idx + 1} • {item.category}
                      </span>
                      <h4>{item.question}</h4>
                    </div>
                    <span
                      className="interview-q-score"
                      style={{
                        color:
                          item.score >= 75
                            ? 'var(--color-success)'
                            : item.score >= 50
                              ? 'var(--color-warning)'
                              : 'var(--color-danger)'
                      }}
                    >
                      <Award size={15} /> {item.score}/100
                    </span>
                  </div>

                  <div className="interview-your-answer">
                    <small>Your Submitted Answer ({item.wordCount} words)</small>
                    <p>{item.answer || 'No answer provided.'}</p>
                  </div>

                  {item.idealAnswer && (
                    <div className="interview-ideal-answer">
                      <small><CheckCircle2 size={13} /> Correct / Ideal Sample Answer</small>
                      <p>{item.idealAnswer}</p>
                    </div>
                  )}

                  <div className="interview-keyword-rows">
                    {item.matchedKeywords.length > 0 && (
                      <div className="interview-kw-group">
                        <small>Matched Keywords:</small>
                        <div className="interview-kw-pills">
                          {item.matchedKeywords.map((kw) => (
                            <span key={kw} className="kw-hit">{kw}</span>
                          ))}
                        </div>
                      </div>
                    )}
                    {item.missingKeywords.length > 0 && (
                      <div className="interview-kw-group">
                        <small>Keywords to Add:</small>
                        <div className="interview-kw-pills">
                          {item.missingKeywords.map((kw) => (
                            <span key={kw} className="kw-miss">{kw}</span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="interview-q-tips">
                    <strong><AlertTriangle size={14} /> Ways to Improve This Answer:</strong>
                    <ul>
                      {item.improvements.map((tip, tipIdx) => (
                        <li key={tipIdx}>{tip}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="start-interview-page">
      <div className="interview-topbar">
        <button onClick={() => navigate('/mock-interview/room', { state: details })}>
          <ArrowLeft size={18} /> Back
        </button>

        <h2>AI Mock Interview — {details.role}</h2>

        <span>Question {questionIndex + 1}/{questions.length}</span>
      </div>

      <div className="interview-main">
        <div className="interviewer-card">
          <div className="bot-icon">
            <Bot size={38} />
          </div>

          <h2>AI Interviewer ({details.level} • {details.type})</h2>
          <p>Write a clear, structured answer using real examples and role-specific terminology.</p>
        </div>

        <div className="question-card">
          <span>{currentQuestion.category.toUpperCase()} QUESTION</span>

          <h2>{currentQuestion.question}</h2>

          <p><Sparkles size={14} style={{ verticalAlign: 'middle', marginRight: 5 }} /> Tip: {currentQuestion.tip}</p>
        </div>

        <div className="answer-card">
          <div className="answer-header-row">
            <h3>Your Text Answer</h3>
            <span className="word-counter">{wordCount} words {wordCount < 25 ? '(aim for 40+ words)' : ''}</span>
          </div>

          <textarea
            placeholder="Type your detailed answer here (mention tools, steps, trade-offs, and measurable results)..."
            value={currentAnswer}
            onChange={(e) => setCurrentAnswer(e.target.value)}
          />

          <div className="answer-actions">
            <button
              type="button"
              className="secondary-interview-btn"
              onClick={handlePrevious}
              disabled={questionIndex === 0}
            >
              Previous Question
            </button>

            <button
              className="submit-answer-btn"
              onClick={handleNext}
              disabled={!currentAnswer.trim()}
            >
              <Send size={18} />
              {questionIndex < questions.length - 1 ? 'Submit & Next' : 'Finish & Get ATS Score'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default StartInterviewPage;
