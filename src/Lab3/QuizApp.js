import React, { Component } from 'react';
import Question from './Question.js';
import Score from './Score.js';
import QuizCreator from './QuizCreator.js';

class QuizApp extends Component {
  constructor(props) {
    super(props);
    this.state = {
      questions: [
        {
          id: 1,
          question: "What is the capital of France?",
          options: ["Paris", "London", "Berlin", "Madrid"],
          answer: "Paris"
        },
        {
          id: 2,
          question: "What is the largest planet in our solar system?",
          options: ["Jupiter", "Saturn", "Mars", "Earth"],
          answer: "Jupiter"
        }
      ],
      currentQuestion: 0,
      score: 0,
      quizEnd: false,
      selectedAnswers: {} // tracks selected choices by question ID
    };
  }

  handleSelectAnswer = (option) => {
    const { questions, currentQuestion, score, selectedAnswers } = this.state;
    const currentQ = questions[currentQuestion];
    
    const isCorrect = option === currentQ.answer;
    const newScore = isCorrect ? score + 1 : score;

    const updatedSelectedAnswers = {
      ...selectedAnswers,
      [currentQ.id]: option
    };

    const nextQuestion = currentQuestion + 1;
    const isEnd = nextQuestion >= questions.length;

    this.setState({
      score: newScore,
      selectedAnswers: updatedSelectedAnswers,
      currentQuestion: isEnd ? currentQuestion : nextQuestion,
      quizEnd: isEnd
    });
  };

  handleResetQuiz = () => {
    this.setState({
      currentQuestion: 0,
      score: 0,
      quizEnd: false,
      selectedAnswers: {}
    });
  };

  handleAddQuestion = (newQuestion) => {
    this.setState((prevState) => {
      const nextId = prevState.questions.length > 0 
        ? Math.max(...prevState.questions.map(q => q.id)) + 1 
        : 1;
      
      const questionWithId = {
        ...newQuestion,
        id: nextId
      };

      return {
        questions: [...prevState.questions, questionWithId]
      };
    });
  };

  render() {
    const { questions, currentQuestion, score, quizEnd } = this.state;

    return (
      <div className="quiz-app-container">
        <div className="quiz-content-layout">
          {/* Creator Panel - Form to add questions */}
          <div className="creator-panel">
            <QuizCreator onAddQuestion={this.handleAddQuestion} />
            <div className="questions-overview">
              <h3 className="panel-subtitle">Quiz Questions ({questions.length})</h3>
              {questions.length === 0 ? (
                <p className="no-questions">No questions.</p>
              ) : (
                <ul className="overview-list">
                  {questions.map((q, idx) => (
                    <li 
                      key={q.id} 
                      className={`overview-item ${idx === currentQuestion && !quizEnd ? 'active' : ''}`}
                    >
                      <span className="q-number">Q{idx + 1}:</span> {q.question}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          {/* Quiz Panel */}
          <div className="quiz-panel">
            {quizEnd ? (
              <div className="quiz-finished-view">
                {/* Display all questions side-by-side matching the screenshot exactly */}
                <div className="questions-summary-grid">
                  {questions.map((q) => {
                    return (
                      <div key={q.id} className="summary-question-card">
                        <h4 className="summary-question-title">Question {q.id}</h4>
                        <p className="question-text">{q.question}</p>
                        <div className="options-list">
                          {q.options.map((option, index) => {
                            return (
                              <span key={index} className="option-link">
                                {option}
                              </span>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
                
                {/* Score display matching exact layout of image 3 */}
                <Score 
                  score={score} 
                  totalQuestions={questions.length} 
                  onReplay={this.handleResetQuiz} 
                />
              </div>
            ) : questions.length > 0 ? (
              <div className="quiz-active-view">
                <Question 
                  question={questions[currentQuestion]}
                  onSelectAnswer={this.handleSelectAnswer}
                />
              </div>
            ) : (
              <div className="empty-quiz-state">
                <p>Please add a question to start the quiz.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }
}

export default QuizApp;
