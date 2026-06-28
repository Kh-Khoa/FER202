import React from 'react';

export default function QuestionItem({ question, index, selectedAnswer, onSelectAnswer }) {
  return (
    <div className="quiz-question-card">
      <h3 className="quiz-question-title">
        Question {index + 1}:
      </h3>
      <p className="quiz-question-text">{question.question}</p>
      
      <div className="quiz-options-list">
        {question.answers.map((answer, optIndex) => {
          const isSelected = selectedAnswer === answer;
          return (
            <label
              key={optIndex}
              className={`quiz-option-item ${isSelected ? 'selected' : ''}`}
            >
              <input
                type="radio"
                name={`question-${index}`}
                value={answer}
                checked={isSelected}
                onChange={() => onSelectAnswer(index, answer)}
                className="quiz-radio-input"
              />
              <span className="quiz-option-text">{answer}</span>
            </label>
          );
        })}
      </div>
    </div>
  );
}
