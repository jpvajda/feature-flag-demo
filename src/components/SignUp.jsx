import React, { useState } from 'react';
import '../styles.css';

const SignUp = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    // In a real app, this would send the data to a backend
    setTimeout(() => {
      setSubmitted(false);
      setEmail('');
      setPassword('');
    }, 2000);
  };

  return (
    <div className="signup-container">
      <h2>Join Flags4Sale Today</h2>
      <p className="signup-subtitle">Start managing your feature flags with ease</p>
      <form onSubmit={handleSubmit} className="signup-form">
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            placeholder="your.email@example.com"
          />
        </div>
        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            placeholder="••••••••"
            minLength="8"
          />
        </div>
        <button type="submit" className="signup-button" disabled={submitted}>
          {submitted ? 'Signing Up...' : 'Sign Up'}
        </button>
      </form>
      {submitted && (
        <p className="signup-success">Thank you for signing up! Check your email for confirmation.</p>
      )}
    </div>
  );
};

export default SignUp;
