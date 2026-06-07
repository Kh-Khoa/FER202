import React, { Component } from 'react';

class Question extends Component {
  constructor(props) {
    super(props);
    this.state = {
      selectedOption: ''
    };
  }

  // Handle selecting an option
  handleSelectOption = (option) => {
    this.setState({ selectedOption: option });
  };

  // Handle submitting the answer
  handleSubmitAnswer = (event) => {
    event.preventDefault();
    const { selectedOption } = this.state;
    if (selectedOption) {
      this.props.onSelectAnswer(selectedOption);
      this.setState({ selectedOption: '' }); // reset for the next question
    }
  };

  render() {
    const { question } = this.props;
    const { selectedOption } = this.state;

    if (!question) return null;

    const options = question.options || [];

    return (
      <div className="question-card">
        <h3 className="question-title">Question {question.id}</h3>
        <p className="question-text">{question.question}</p>
        
        <form onSubmit={this.handleSubmitAnswer}>
          <div className="options-list">
            {options.map((option, index) => {
              const isSelected = selectedOption === option;
              return (
                <button
                  key={index}
                  type="button"
                  className={`option-link ${isSelected ? 'selected' : ''}`}
                  onClick={() => this.handleSelectOption(option)}
                >
                  {option}
                </button>
              );
            })}
          </div>
          
          <button 
            type="submit" 
            className="submit-btn" 
            disabled={!selectedOption}
          >
            Submit Answer
          </button>
        </form>
      </div>
    );
  }
}

export default Question;
