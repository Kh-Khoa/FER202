import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { resetQuiz } from '../redux/quizSlice';

const QuizResult = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { questions, answers } = useSelector((state) => state.quiz);

  // Calculate score
  let correctCount = 0;
  questions.forEach((q) => {
    if (answers[q.id] === q.correctAnswer) {
      correctCount++;
    }
  });

  const handleRetake = () => {
    dispatch(resetQuiz());
    navigate('/quizzes');
  };

  return (
    <div className="quiz-container">
      {/* Banner */}
      <div className="quiz-banner">
        <h1>Quiz Review</h1>
      </div>

      {/* Score Summary */}
      <div className="score-summary-card">
        <h2>Quiz Summary</h2>
        <div className="score-badge">
          <span>{correctCount}</span> / {questions.length} Correct
        </div>
        <p className="score-percentage">
          Percentage: {Math.round((correctCount / questions.length) * 100)}%
        </p>
        <button className="retake-btn" onClick={handleRetake}>
          Retake Quiz
        </button>
      </div>

      {/* Results List */}
      <div className="results-list">
        {questions.map((question, index) => {
          const userAnswer = answers[question.id] || '';
          const isCorrect = userAnswer === question.correctAnswer;

          return (
            <div 
              key={question.id} 
              className={`result-card ${isCorrect ? 'correct' : 'incorrect'}`}
            >
              <h3 className="result-question-title">
                Q.{index + 1}. {question.questionText}
              </h3>

              <div className="result-options-list">
                {question.options.map((option, idx) => {
                  const isUserSelected = userAnswer === option;
                  return (
                    <div key={idx} className="result-option-row">
                      <input 
                        type="radio" 
                        name={`result-q-${question.id}`}
                        checked={isUserSelected}
                        disabled
                        id={`res-opt-${question.id}-${idx}`}
                      />
                      <label 
                        htmlFor={`res-opt-${question.id}-${idx}`}
                        className={isUserSelected ? 'user-choice' : ''}
                      >
                        {option}
                      </label>
                    </div>
                  );
                })}
              </div>

              <div className="correct-answer-bar">
                Right answer is: <strong>{question.correctAnswer}</strong>
              </div>
            </div>
          );
        })}
      </div>

      <div className="bottom-reset-wrapper">
        <button className="retake-btn large" onClick={handleRetake}>
          Try Again
        </button>
      </div>
    </div>
  );
};

export default QuizResult;
