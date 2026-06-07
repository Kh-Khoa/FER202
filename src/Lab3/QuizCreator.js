import React, { Component } from 'react';

class QuizCreator extends Component {
  constructor(props) {
    super(props);
    this.state = {
      questionText: '',
      option1: '',
      option2: '',
      option3: '',
      option4: '',
      correctAnswer: 'option1',
      error: ''
    };
  }

  handleInputChange = (event) => {
    const { name, value } = event.target;
    this.setState({ [name]: value, error: '' });
  };

  handleSubmit = (event) => {
    event.preventDefault();
    const { questionText, option1, option2, option3, option4, correctAnswer } = this.state;

    if (!questionText.trim()) {
      this.setState({ error: 'Question text is required.' });
      return;
    }

    if (!option1.trim() || !option2.trim() || !option3.trim() || !option4.trim()) {
      this.setState({ error: 'All 4 options are required.' });
      return;
    }

    // Determine the answer string based on the selected radio option
    let answerText = '';
    if (correctAnswer === 'option1') answerText = option1;
    else if (correctAnswer === 'option2') answerText = option2;
    else if (correctAnswer === 'option3') answerText = option3;
    else if (correctAnswer === 'option4') answerText = option4;

    const options = [option1.trim(), option2.trim(), option3.trim(), option4.trim()];

    this.props.onAddQuestion({
      question: questionText.trim(),
      options: options,
      answer: answerText.trim()
    });

    // Reset Form fields
    this.setState({
      questionText: '',
      option1: '',
      option2: '',
      option3: '',
      option4: '',
      correctAnswer: 'option1',
      error: ''
    });
  };

  render() {
    const { questionText, option1, option2, option3, option4, correctAnswer, error } = this.state;

    return (
      <div className="creator-card">
        <h3 className="creator-title">Add Questions to the Quiz</h3>
        {error && <div className="error-message">{error}</div>}
        <form onSubmit={this.handleSubmit} className="creator-form">
          <div className="form-group">
            <label htmlFor="questionText" className="form-label">Question Text</label>
            <input
              type="text"
              id="questionText"
              name="questionText"
              value={questionText}
              onChange={this.handleInputChange}
              className="form-input"
              placeholder="e.g., What is the capital of Japan?"
            />
          </div>

          <div className="options-grid">
            <div className="form-group-option">
              <label htmlFor="option1" className="form-label">Option 1</label>
              <input
                type="text"
                id="option1"
                name="option1"
                value={option1}
                onChange={this.handleInputChange}
                className="form-input"
                placeholder="Option 1"
              />
              <label className="radio-label">
                <input
                  type="radio"
                  name="correctAnswer"
                  value="option1"
                  checked={correctAnswer === 'option1'}
                  onChange={this.handleInputChange}
                />
                Correct Answer
              </label>
            </div>

            <div className="form-group-option">
              <label htmlFor="option2" className="form-label">Option 2</label>
              <input
                type="text"
                id="option2"
                name="option2"
                value={option2}
                onChange={this.handleInputChange}
                className="form-input"
                placeholder="Option 2"
              />
              <label className="radio-label">
                <input
                  type="radio"
                  name="correctAnswer"
                  value="option2"
                  checked={correctAnswer === 'option2'}
                  onChange={this.handleInputChange}
                />
                Correct Answer
              </label>
            </div>

            <div className="form-group-option">
              <label htmlFor="option3" className="form-label">Option 3</label>
              <input
                type="text"
                id="option3"
                name="option3"
                value={option3}
                onChange={this.handleInputChange}
                className="form-input"
                placeholder="Option 3"
              />
              <label className="radio-label">
                <input
                  type="radio"
                  name="correctAnswer"
                  value="option3"
                  checked={correctAnswer === 'option3'}
                  onChange={this.handleInputChange}
                />
                Correct Answer
              </label>
            </div>

            <div className="form-group-option">
              <label htmlFor="option4" className="form-label">Option 4</label>
              <input
                type="text"
                id="option4"
                name="option4"
                value={option4}
                onChange={this.handleInputChange}
                className="form-input"
                placeholder="Option 4"
              />
              <label className="radio-label">
                <input
                  type="radio"
                  name="correctAnswer"
                  value="option4"
                  checked={correctAnswer === 'option4'}
                  onChange={this.handleInputChange}
                />
                Correct Answer
              </label>
            </div>
          </div>

          <button type="submit" className="add-question-btn">
            Add Question
          </button>
        </form>
      </div>
    );
  }
}

export default QuizCreator;
