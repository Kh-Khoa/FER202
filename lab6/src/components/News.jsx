import React from 'react';

const News = () => {
  const articles = [
    {
      id: 1,
      title: "JavaScript in 2026: What's New?",
      date: "July 11, 2026",
      summary: "Explore the new features proposed for ECMAScript 2026, including pattern matching, pipeline operators, and brand new methods for record and tuple manipulation.",
      category: "Tech News"
    },
    {
      id: 2,
      title: "Redux Toolkit 2.0 and Beyond",
      date: "June 25, 2026",
      summary: "Redux Toolkit introduces significant performance upgrades and reduces boilerplate codes even further, making state slices easier to organize.",
      category: "Frameworks"
    },
    {
      id: 3,
      title: "Why Vanilla CSS is Making a Comeback",
      date: "May 18, 2026",
      summary: "With new custom properties, modern nesting, and container queries, developers are choosing Vanilla CSS over heavy utility frameworks like Tailwind.",
      category: "Styling"
    }
  ];

  return (
    <div className="page-container news-page">
      <h1>Latest News & Updates</h1>
      <div className="news-grid">
        {articles.map(article => (
          <div key={article.id} className="news-card">
            <span className="news-category">{article.category}</span>
            <h2>{article.title}</h2>
            <span className="news-date">{article.date}</span>
            <p>{article.summary}</p>
            <button className="read-more-btn">Read Full Article</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default News;
