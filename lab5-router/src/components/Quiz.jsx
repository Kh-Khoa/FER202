import React, { useState, useEffect, useContext } from 'react';
import { quizData } from './quizData';
import { QuizContext, QuizProvider } from './QuizContext';
import QuestionItem from './QuestionItem';

const QuizInner = ({ questions }) => {
  const { selectedAnswers, selectAnswer, resetSelections } = useContext(QuizContext);
  
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [isQuizCompleted, setIsQuizCompleted] = useState(false);

  useEffect(() => {
    if (questions.length === 0) {
      setCurrentQuestionIndex(0);
      setIsQuizCompleted(false);
    } else if (currentQuestionIndex >= questions.length) {
      setCurrentQuestionIndex(questions.length - 1);
    }
  }, [questions, currentQuestionIndex]);

  const handleNextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      setIsQuizCompleted(true);
    }
  };

  const handlePrevQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    }
  };

  const handleRestartQuiz = () => {
    setCurrentQuestionIndex(0);
    setIsQuizCompleted(false);
    resetSelections();
  };

  const totalQuestions = questions.length;
  const correctCount = questions.reduce((acc, q, idx) => {
    if (selectedAnswers[idx] === q.correctAnswer) {
      return acc + 1;
    }
    return acc;
  }, 0);

  if (totalQuestions === 0) {
    return <div className="quiz-empty">No questions available.</div>;
  }

  return (
    <div className="quiz-container">
      <div className="quiz-card">
        {isQuizCompleted ? (
          <div className="quiz-completed-view">
            <div className="quiz-score-badge">
              <span className="score-num">{correctCount}</span>
              <span className="score-total">/ {totalQuestions}</span>
            </div>
            <h2 className="completed-title">Quiz Completed!</h2>
            <p className="completed-feedback">
              {correctCount === totalQuestions 
                ? "Perfect score! Outstanding job!" 
                : correctCount >= totalQuestions / 2 
                ? "Good job! You passed the quiz." 
                : "Keep studying and try again!"}
            </p>
            <button onClick={handleRestartQuiz} className="btn-restart">
              Restart Quiz
            </button>
          </div>
        ) : (
          <div>
            <div className="quiz-progress-bar">
              <div 
                className="quiz-progress-fill"
                style={{ width: `${((currentQuestionIndex + 1) / totalQuestions) * 100}%` }}
              ></div>
            </div>
            
            <QuestionItem 
              question={questions[currentQuestionIndex]}
              index={currentQuestionIndex}
              selectedAnswer={selectedAnswers[currentQuestionIndex]}
              onSelectAnswer={selectAnswer}
            />
            
            <div className="quiz-actions">
              <button
                onClick={handlePrevQuestion}
                className="btn-prev"
                disabled={currentQuestionIndex === 0}
              >
                Previous
              </button>
              <button
                onClick={handleNextQuestion}
                className="btn-next"
                disabled={selectedAnswers[currentQuestionIndex] === undefined}
              >
                {currentQuestionIndex === totalQuestions - 1 ? 'Finish' : 'Next'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default function Quiz() {
  const [questions] = useState(quizData);

  return (
    <QuizProvider>
      <QuizInner questions={questions} />
    </QuizProvider>
  );
}
