import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { selectAnswer, setCurrentIndex, submitQuiz } from '../redux/quizSlice';

const Quiz = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { questions, currentIndex, answers } = useSelector((state) => state.quiz);

  if (!questions || questions.length === 0) {
    return <div className="loading">Loading quiz questions...</div>;
  }

  const currentQuestion = questions[currentIndex];
  const selectedAnswer = answers[currentQuestion.id] || '';

  const handleOptionSelect = (option) => {
    dispatch(selectAnswer({ questionId: currentQuestion.id, answer: option }));
  };

  const goToFirst = () => dispatch(setCurrentIndex(0));
  const goToPrev = () => dispatch(setCurrentIndex(Math.max(0, currentIndex - 1)));
  const goToNext = () => dispatch(setCurrentIndex(Math.min(questions.length - 1, currentIndex + 1)));
  const goToLast = () => dispatch(setCurrentIndex(questions.length - 1));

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
        <h1>JavaScript Quiz</h1>
      </div>

      {/* Main Question Panel */}
      <div className="question-card">
        <h2 className="question-title">
          Q.{currentIndex + 1} {currentQuestion.questionText}
        </h2>

        {/* Options Grid */}
        <div className="options-grid">
          {currentQuestion.options.map((option, index) => {
            const isChecked = selectedAnswer === option;
            return (
              <div 
                key={index} 
                className={`option-card ${isChecked ? 'selected' : ''}`}
                onClick={() => handleOptionSelect(option)}
              >
                <input 
                  type="radio" 
                  name={`question-${currentQuestion.id}`}
                  value={option}
                  checked={isChecked}
                  onChange={() => handleOptionSelect(option)}
                  id={`opt-${index}`}
                />
                <label htmlFor={`opt-${index}`} onClick={(e) => e.stopPropagation()}>
                  {option}
                </label>
              </div>
            );
          })}
        </div>

        {/* Pagination Controls */}
        <div className="pagination-wrapper">
          <div className="pagination-buttons">
            <button 
              className="page-btn" 
              onClick={goToFirst} 
              disabled={currentIndex === 0}
            >
              First
            </button>
            <button 
              className="page-btn" 
              onClick={goToPrev} 
              disabled={currentIndex === 0}
            >
              Prev
            </button>
            <button 
              className="page-btn" 
              onClick={goToNext} 
              disabled={currentIndex === questions.length - 1}
            >
              Next
            </button>
            <button 
              className="page-btn" 
              onClick={goToLast} 
              disabled={currentIndex === questions.length - 1}
            >
              Last
            </button>
          </div>
        </div>
      </div>

      {/* Footer Navigation Action Buttons */}
      <div className="quiz-footer-actions">
        <button 
          className="action-btn quiz-btn active"
          onClick={() => navigate('/quizzes')}
        >
          Quiz
        </button>
        <button 
          className="action-btn review-btn"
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

export default Quiz;
