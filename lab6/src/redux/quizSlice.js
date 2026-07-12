import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Pre-defined JavaScript Quiz Questions
const quizQuestions = [
  {
    id: 1,
    questionText: "Inside which HTML element do we put the JavaScript?",
    options: ["javascript", "scripting", "script", "js"],
    correctAnswer: "script"
  },
  {
    id: 2,
    questionText: "What are variables used for in JavaScript Programs?",
    options: [
      "Storing numbers, dates, or other values",
      "Varying randomly",
      "Causing high-school algebra flashbacks",
      "None of these"
    ],
    correctAnswer: "Storing numbers, dates, or other values"
  },
  {
    id: 3,
    questionText: "Which of the following can't be done with client-side JavaScript?",
    options: [
      "Validating a form",
      "Sending a form's contents by email",
      "Storing the user's send form's contents to a database",
      "None of these"
    ],
    correctAnswer: "Storing the user's send form's contents to a database"
  },
  {
    id: 4,
    questionText: "What is the correct JavaScript syntax to write 'Hello World'?",
    options: [
      "response.write('Hello World')",
      "'Hello World'",
      "document.write('Hello World')",
      "printf('Hello World')"
    ],
    correctAnswer: "document.write('Hello World')"
  },
  {
    id: 5,
    questionText: "How do you write 'Hello World' in an alert box?",
    options: [
      "msgBox('Hello World');",
      "alertBox('Hello World');",
      "msg('Hello World');",
      "alert('Hello World');"
    ],
    correctAnswer: "alert('Hello World');"
  },
  {
    id: 6,
    questionText: "How do you create a function in JavaScript?",
    options: [
      "function = myFunction()",
      "function myFunction()",
      "function:myFunction()",
      "new function myFunction()"
    ],
    correctAnswer: "function myFunction()"
  },
  {
    id: 7,
    questionText: "How do you call a function named 'myFunction'?",
    options: [
      "call myFunction()",
      "myFunction()",
      "call function myFunction()",
      "myFunction(call)"
    ],
    correctAnswer: "myFunction()"
  },
  {
    id: 8,
    questionText: "How to write an IF statement in JavaScript?",
    options: [
      "if i = 5 then",
      "if i = 5",
      "if (i == 5)",
      "if i == 5 then"
    ],
    correctAnswer: "if (i == 5)"
  },
  {
    id: 9,
    questionText: "How to write an IF statement for executing some code if 'i' is NOT equal to 5?",
    options: [
      "if (i <> 5)",
      "if i <> 5",
      "if (i != 5)",
      "if i != 5"
    ],
    correctAnswer: "if (i != 5)"
  },
  {
    id: 10,
    questionText: "How does a FOR loop start?",
    options: [
      "for (i = 0; i <= 5; i++)",
      "for (i = 0; i <= 5)",
      "for i = 1 to 5",
      "for (i <= 5; i++)"
    ],
    correctAnswer: "for (i = 0; i <= 5; i++)"
  }
];

// Async Thunk demonstrating Redux Thunk integration
export const fetchQuizQuestions = createAsyncThunk(
  'quiz/fetchQuizQuestions',
  async () => {
    // Simulating async network call
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(quizQuestions);
      }, 300);
    });
  }
);

const quizSlice = createSlice({
  name: 'quiz',
  initialState: {
    questions: quizQuestions,
    currentIndex: 0,
    answers: {}, // maps question ID to selected answer string
    isSubmitted: false,
    status: 'idle',
    error: null
  },
  reducers: {
    selectAnswer: (state, action) => {
      const { questionId, answer } = action.payload;
      state.answers[questionId] = answer;
    },
    setCurrentIndex: (state, action) => {
      state.currentIndex = action.payload;
    },
    submitQuiz: (state) => {
      state.isSubmitted = true;
    },
    resetQuiz: (state) => {
      state.currentIndex = 0;
      state.answers = {};
      state.isSubmitted = false;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchQuizQuestions.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchQuizQuestions.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.questions = action.payload;
      })
      .addCase(fetchQuizQuestions.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      });
  }
});

export const { selectAnswer, setCurrentIndex, submitQuiz, resetQuiz } = quizSlice.actions;
export default quizSlice.reducer;
