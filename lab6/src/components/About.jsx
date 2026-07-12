import React from 'react';

const About = () => {
  return (
    <div className="page-container about-page">
      <div className="content-card">
        <h1>About the Quiz Application</h1>
        <p>
          This application was built as part of <strong>Lab 6: About Redux, Redux Thunk and Redux Toolkit</strong>. It demonstrates how to combine React, Redux, and React Router to build a stateful, interactive web application.
        </p>

        <h2>Technology Stack Used</h2>
        <table className="tech-table">
          <thead>
            <tr>
              <th>Technology</th>
              <th>Version / Purpose</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>React</strong></td>
              <td>User interface and component structure.</td>
            </tr>
            <tr>
              <td><strong>Redux Toolkit</strong></td>
              <td>Managing state logic via slices, configureStore, and createSlice.</td>
            </tr>
            <tr>
              <td><strong>Redux Thunk</strong></td>
              <td>Asynchronous action support for side effects and data fetching.</td>
            </tr>
            <tr>
              <td><strong>React Redux</strong></td>
              <td>Hook bindings (`useSelector`, `useDispatch`) to connect React components to Redux.</td>
            </tr>
            <tr>
              <td><strong>React Router DOM</strong></td>
              <td>Multi-page routing support (`/`, `/quizzes`, `/quiz/review`, `/quiz/result`).</td>
            </tr>
          </tbody>
        </table>

        <h2>Features Checklist</h2>
        <ul className="features-checklist">
          <li>✔️ Setting up the Redux Store using configureStore.</li>
          <li>✔️ Defining state slices using createSlice.</li>
          <li>✔️ Question-by-question navigation (First, Prev, Next, Last).</li>
          <li>✔️ Quiz review grid to track answered and unanswered questions.</li>
          <li>✔️ Instant color-coded quiz results and right-answer indicators.</li>
        </ul>
      </div>
    </div>
  );
};

export default About;
