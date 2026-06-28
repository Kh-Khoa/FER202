import React from 'react';

export default function About() {
  return (
    <div className="about-container my-5 text-center">
      <div className="about-card shadow-sm p-5 border-0 rounded-4">
        <h2 className="about-title mb-4">About Our App</h2>
        <p className="about-lead text-muted mb-4">
          Welcome to the ultimate React Router demonstration! 
          This application highlights dynamic route management, global state coordination with React Context, and modern UI practices.
        </p>
        <div className="row mt-5">
          <div className="col-md-4">
            <div className="feature-icon mb-3">🚀</div>
            <h5>React Router</h5>
            <p className="text-muted">Declarative routing for fluid single-page transitions.</p>
          </div>
          <div className="col-md-4">
            <div className="feature-icon mb-3">📝</div>
            <h5>Quiz Module</h5>
            <p className="text-muted">Interactive context-driven quiz logic tracking your progress.</p>
          </div>
          <div className="col-md-4">
            <div className="feature-icon mb-3">🎨</div>
            <h5>Premium Style</h5>
            <p className="text-muted">Rich colors, elegant typography, and responsive grids.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
