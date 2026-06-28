import React, { createContext, useState } from 'react';

// Create the context for selected answers
export const QuizContext = createContext();

// Provide the context state to components
export const QuizProvider = ({ children }) => {
  const [selectedAnswers, setSelectedAnswers] = useState({});

  const selectAnswer = (questionIndex, answer) => {
    setSelectedAnswers((prev) => ({
      ...prev,
      [questionIndex]: answer,
    }));
  };

  const resetSelections = () => {
    setSelectedAnswers({});
  };

  return (
    <QuizContext.Provider value={{ selectedAnswers, selectAnswer, resetSelections }}>
      {children}
    </QuizContext.Provider>
  );
};
