import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  startTechnicalTest,
  answerTechnicalQuestion,
  nextTechnicalQuestion,
  prevTechnicalQuestion,
  tickTechnicalTimer,
  finishTechnicalTest
} from '../store/slices/assessmentSlice';
import { Clock, ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';

export default function TechnicalTestPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);
  const { questions, currentIndex, userAnswers, timeLeft, timerActive, totalQuestions, courseKey } = useSelector(
    (state) => state.assessment.technical
  );

  // Initialize test with student's course
  useEffect(() => {
    if (!timerActive || questions.length === 0) {
      dispatch(startTechnicalTest(user?.course || "CSE"));
    }
  }, [dispatch, user?.course]);

  // Interval timer
  useEffect(() => {
    let interval = null;
    if (timerActive) {
      interval = setInterval(() => {
        dispatch(tickTechnicalTimer());
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [timerActive, dispatch]);

  // Auto-finish on timer expiration
  useEffect(() => {
    if (timeLeft <= 0 && timerActive) {
      dispatch(finishTechnicalTest());
      navigate('/assessments/technical/result');
    }
  }, [timeLeft, timerActive, dispatch, navigate]);

  const currentQ = questions[currentIndex];
  if (!currentQ) {
    return (
      <div style={{ textAlign: 'center', padding: '60px 20px' }}>
        <p>Loading technical assessment questions for {courseKey || "your stream"}...</p>
      </div>
    );
  }

  const formatTime = (secs) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const handleSelectOption = (optionIndex) => {
    dispatch(answerTechnicalQuestion({ questionIndex: currentIndex, answerIndex: optionIndex }));
  };

  const handleNext = () => {
    if (userAnswers[currentIndex] === null) {
      alert("Please select an option before proceeding to the next question.");
      return;
    }

    if (currentIndex < totalQuestions - 1) {
      dispatch(nextTechnicalQuestion());
    } else {
      dispatch(finishTechnicalTest());
      navigate('/assessments/technical/result');
    }
  };

  const handlePrev = () => {
    dispatch(prevTechnicalQuestion());
  };

  const isUrgent = timeLeft < 120;
  const progressPercent = Math.round(((currentIndex + 1) / totalQuestions) * 100);

  return (
    <div className="test-wrapper">
      {/* Test Header Bar */}
      <div className="test-header-bar">
        <div className="test-meta">
          <span>TECHNICAL ASSESSMENT — {courseKey}</span>
          <strong>Question {currentIndex + 1} of {totalQuestions}</strong>
        </div>

        <div className={`test-timer ${isUrgent ? 'urgent' : ''}`}>
          <Clock size={18} />
          <span>{formatTime(timeLeft)}</span>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="progress-track" style={{ height: 6, marginBottom: 20 }}>
        <div className="progress-bar-fill" style={{ width: `${progressPercent}%` }} />
      </div>

      {/* Question Card */}
      <div className="question-card">
        <span className="question-tag">{currentQ.category || "Technical"}</span>
        <h2 className="question-title">{currentQ.question}</h2>

        {/* Options */}
        <div className="options-list">
          {currentQ.options.map((option, idx) => {
            const isSelected = userAnswers[currentIndex] === idx;
            const letter = String.fromCharCode(65 + idx);

            return (
              <div
                key={idx}
                className={`option-item ${isSelected ? 'selected' : ''}`}
                onClick={() => handleSelectOption(idx)}
              >
                <div className="option-letter">{letter}</div>
                <span style={{ fontSize: '1rem', color: 'var(--text-primary)' }}>{option}</span>
              </div>
            );
          })}
        </div>

        {/* Navigation Buttons */}
        <div className="test-nav-controls">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={handlePrev}
            disabled={currentIndex === 0}
            style={{ opacity: currentIndex === 0 ? 0.4 : 1, cursor: currentIndex === 0 ? 'not-allowed' : 'pointer' }}
          >
            <ArrowLeft size={16} /> Previous
          </button>

          <button
            type="button"
            className="btn btn-primary"
            onClick={handleNext}
            style={{ padding: '12px 24px' }}
          >
            {currentIndex === totalQuestions - 1 ? (
              <>Submit Technical Test <CheckCircle2 size={16} /></>
            ) : (
              <>Next <ArrowRight size={16} /></>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
