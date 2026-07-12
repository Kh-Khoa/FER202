import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { setCurrentIndex, submitQuiz } from '../redux/quizSlice';

const QuizReview = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { questions, answers } = useSelector((state) => state.quiz);

  const handleCardClick = (index) => {
    dispatch(setCurrentIndex(index));
    navigate('/quizzes');
  };

  const handleSubmit = () => {
    const answeredCount = Object.keys(answers).length;
    const confirmMessage = answeredCount < questions.length
      ? `You have answered ${answeredCount}/${questions.length} questions. Do you want to submit and view results?`
      : "Are you sure you want to submit your quiz?";
    
    if (window.confirm(confirmMessage)) {
      dispatch(submitQuiz());
      navigate('/quiz/result');
    }
  };

  return (
    <div className="quiz-container">
      {/* Banner */}
      <div className="quiz-banner">
        <h1>Quiz Review</h1>
      </div>

      {/* Review Grid */}
      <div className="review-grid">
        {questions.map((question, index) => {
          const isAnswered = !!answers[question.id];
          return (
            <div
              key={question.id}
              className={`review-card ${isAnswered ? 'answered' : 'unanswered'}`}
              onClick={() => handleCardClick(index)}
              title="Click to jump to this question"
            >
              <div className="review-card-title">Question No</div>
              <div className="review-card-num">{index + 1}</div>
              <div className="review-card-status">
                {isAnswered ? 'Answered' : 'Unanswered'}
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer Navigation Action Buttons */}
      <div className="quiz-footer-actions">
        <button 
          className="action-btn quiz-btn"
          onClick={() => navigate('/quizzes')}
        >
          Quiz
        </button>
        <button 
          className="action-btn review-btn active"
          onClick={() => navigate('/quiz/review')}
        >
          Quiz Review
        </button>
        <button 
          className="action-btn submit-btn"
          onClick={handleSubmit}
        >
          Submit
        </button>
      </div>
    </div>
  );
};

export default QuizReview;
