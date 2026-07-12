import React from 'react';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="page-container home-page">
      <div className="hero-section">
        <h1>Welcome to JavaScript Quiz!</h1>
        <p className="subtitle">
          Test your JavaScript skills, improve your syntax understanding, and review your answers instantly with our interactive training platform.
        </p>
        <div className="features-list">
          <div className="feature-item">
            <span className="feature-icon">⚡</span>
            <h3>10 Dynamic Questions</h3>
            <p>Hand-picked basic and advanced JavaScript interview questions.</p>
          </div>
          <div className="feature-item">
            <span className="feature-icon">🛡️</span>
            <h3>State Management</h3>
            <p>Powered by Redux Toolkit, Redux Thunk and React Redux.</p>
          </div>
          <div className="feature-item">
            <span className="feature-icon">🎯</span>
            <h3>Instant Feedback</h3>
            <p>Review and analyze incorrect answers with the detailed review screen.</p>
          </div>
        </div>
        <button className="cta-btn" onClick={() => navigate('/quizzes')}>
          Start Quiz Now
        </button>
      </div>
    </div>
  );
};

export default Home;
