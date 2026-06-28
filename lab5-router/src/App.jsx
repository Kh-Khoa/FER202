import React from 'react';
import { Routes, Route, NavLink } from 'react-router-dom';
import Home from './components/Home';
import About from './components/About';
import News from './components/News';
import Quiz from './components/Quiz';
import Contact from './components/Contact';

function App() {
  return (
    <div className="app-wrapper">
      {/* Navigation Header */}
      <nav className="main-navbar py-3 mb-4">
        <div className="container d-flex justify-content-start align-items-center gap-4">
          <NavLink 
            to="/" 
            className={({ isActive }) => `custom-nav-link ${isActive ? 'active' : ''}`}
          >
            Home
          </NavLink>
          <NavLink 
            to="/about" 
            className={({ isActive }) => `custom-nav-link ${isActive ? 'active' : ''}`}
          >
            About
          </NavLink>
          <NavLink 
            to="/news" 
            className={({ isActive }) => `custom-nav-link ${isActive ? 'active' : ''}`}
          >
            News
          </NavLink>
          <NavLink 
            to="/quiz" 
            className={({ isActive }) => `custom-nav-link ${isActive ? 'active' : ''}`}
          >
            Quiz
          </NavLink>
          <NavLink 
            to="/contact" 
            className={({ isActive }) => `custom-nav-link ${isActive ? 'active' : ''}`}
          >
            Contact
          </NavLink>
        </div>
      </nav>

      {/* Main Pages Content */}
      <main className="main-content container pb-5">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/news" element={<News />} />
          <Route path="/quiz" element={<Quiz />} />
          <Route path="/contact" element={<Contact />} />
          {/* Fallback route */}
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
