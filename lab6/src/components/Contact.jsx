import React, { useState } from 'react';

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.message) {
      setSubmitted(true);
    } else {
      alert("Please fill out all fields.");
    }
  };

  return (
    <div className="page-container contact-page">
      <div className="contact-card">
        <h1>Contact Us</h1>
        <p>Have questions about this quiz or want to report a bug? Send us a message!</p>
        
        {submitted ? (
          <div className="success-message">
            <h3>Thank You!</h3>
            <p>Your message has been sent successfully. We will get back to you soon.</p>
            <button className="cta-btn" onClick={() => setSubmitted(false)}>Send Another Message</button>
          </div>
        ) : (
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Name</label>
              <input 
                type="text" 
                placeholder="Enter your name" 
                value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
                required
              />
            </div>
            
            <div className="form-group">
              <label>Email</label>
              <input 
                type="email" 
                placeholder="Enter your email" 
                value={formData.email}
                onChange={e => setFormData({...formData, email: e.target.value})}
                required
              />
            </div>
            
            <div className="form-group">
              <label>Message</label>
              <textarea 
                rows="5" 
                placeholder="Enter your message" 
                value={formData.message}
                onChange={e => setFormData({...formData, message: e.target.value})}
                required
              ></textarea>
            </div>
            
            <button type="submit" className="submit-form-btn">Send Message</button>
          </form>
        )}
      </div>
    </div>
  );
};

export default Contact;
