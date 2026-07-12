import React from 'react';
import { NavLink } from 'react-router-dom';

const Header = () => {
  return (
    <header className="main-header">
      <nav className="nav-container">
        <NavLink 
          to="/" 
          className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
        >
          Home
        </NavLink>
        <NavLink 
          to="/about" 
          className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
        >
          About
        </NavLink>
        <NavLink 
          to="/news" 
          className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
        >
          News
        </NavLink>
        <NavLink 
          to="/quizzes" 
          className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
        >
          Quiz
        </NavLink>
        <NavLink 
          to="/contact" 
          className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
        >
          Contact
        </NavLink>
      </nav>
    </header>
  );
};

export default Header;
