import React, { Component } from 'react';

class Score extends Component {
  handleShare = () => {
    const shareText = `I completed the Quiz and scored ${this.props.score}/${this.props.totalQuestions}! Can you beat my score?`;
    
    if (navigator.share) {
      navigator.share({
        title: 'Quiz Result',
        text: shareText,
        url: window.location.href,
      })
      .then(() => console.log('Successful share'))
      .catch((error) => console.log('Error sharing', error));
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(shareText)
        .then(() => {
          alert('Result copied to clipboard! Share it with your friends.');
        })
        .catch((err) => {
          console.error('Failed to copy text: ', err);
          alert(`Your Score: ${this.props.score}/${this.props.totalQuestions}`);
        });
    }
  };

  render() {
    const { score, onReplay } = this.props;

    return (
      <div className="score-card">
        <h2 className="quiz-ended-title">Quiz Ended</h2>
        <div className="score-display">
          Your Score: {score}
        </div>
        <div className="score-actions">
          <button type="button" className="action-btn replay-btn" onClick={onReplay}>
            Replay
          </button>
          <button type="button" className="action-btn share-btn" onClick={this.handleShare}>
            Share Result
          </button>
        </div>
      </div>
    );
  }
}

export default Score;
