import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import '../../css/mockInterview.css';

function InterviewRoomPage() {
  const location = useLocation();
  const navigate = useNavigate();

  const details = location.state;

  if (!details) {
    return (
      <div className="mock-page">
        <div className="mock-card">
          <h2>No interview details found.</h2>
          <p>Please configure your interview preferences first.</p>
          <button className="mock-button" onClick={() => navigate('/mock-interview')}>
            Go Back to Setup
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mock-page">
      <div className="mock-banner">
        <h1>Welcome to Your Interview Room</h1>
        <p>Your tailored question set is ready. Submit detailed answers to receive your ATS-style interview score and improvement plan.</p>
      </div>

      <div className="mock-card">
        <h2>Interview Details</h2>
        <p>Review your configuration before starting the session.</p>

        <div className="interview-summary-grid">
          <div className="interview-summary-item">
            <small>Job Role</small>
            <strong>{details.role}</strong>
          </div>
          <div className="interview-summary-item">
            <small>Difficulty</small>
            <strong>{details.level}</strong>
          </div>
          <div className="interview-summary-item">
            <small>Interview Type</small>
            <strong>{details.type}</strong>
          </div>
          <div className="interview-summary-item">
            <small>Duration</small>
            <strong>{details.duration} Minutes</strong>
          </div>
        </div>

        <div className="interview-actions">
          <button
            className="back-setup-btn"
            onClick={() => navigate('/mock-interview')}
          >
            Back to Setup
          </button>

          <button
            className="start-rehearsal-btn"
            onClick={() => navigate('/mock-interview/start', { state: details })}
          >
            Start Interactive Interview
          </button>
        </div>
      </div>
    </div>
  );
}

export default InterviewRoomPage;
