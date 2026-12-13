import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../../css/mockInterview.css';

function MockInterviewPage() {
  const navigate = useNavigate();

  const handleSubmit = (event) => {
    event.preventDefault();

    const formData = new FormData(event.target);
    const details = {
      ...Object.fromEntries(formData.entries()),
      answerMode: 'Text'
    };

    navigate('/mock-interview/room', {
      state: details
    });
  };

  return (
    <div className="mock-page">
      <div className="mock-banner">
        <h1>AI Mock Interview</h1>
        <p>Practice text-based interviews tailored to your role and receive an instant ATS-style score with personalized improvement feedback.</p>
      </div>

      <div className="mock-card">
        <h2>Set Up Your Interview</h2>
        <p>Choose your role, difficulty, and interview focus to generate tailored questions and answer evaluation.</p>

        <form onSubmit={handleSubmit}>
          <div className="mock-grid">
            <div className="mock-field">
              <label htmlFor="role">Job Role</label>
              <select id="role" name="role" required>
                <option value="">Select role</option>
                <option>Python Developer</option>
                <option>Java Developer</option>
                <option>Web Developer</option>
                <option>Data Analyst</option>
                <option>Machine Learning Engineer</option>
              </select>
            </div>

            <div className="mock-field">
              <label htmlFor="level">Difficulty</label>
              <select id="level" name="level" required>
                <option value="">Select difficulty</option>
                <option>Beginner</option>
                <option>Intermediate</option>
                <option>Advanced</option>
              </select>
            </div>

            <div className="mock-field">
              <label htmlFor="type">Interview Type</label>
              <select id="type" name="type" required>
                <option value="">Select type</option>
                <option>Technical</option>
                <option>HR</option>
                <option>Technical + HR</option>
              </select>
            </div>

            <div className="mock-field">
              <label htmlFor="duration">Duration</label>
              <select id="duration" name="duration" required>
                <option value="">Select duration</option>
                <option value="10">10 Minutes</option>
                <option value="20">20 Minutes</option>
                <option value="30">30 Minutes</option>
              </select>
            </div>
          </div>

          <button type="submit" className="mock-button">
            Start Interview
          </button>
        </form>
      </div>
    </div>
  );
}

export default MockInterviewPage;
