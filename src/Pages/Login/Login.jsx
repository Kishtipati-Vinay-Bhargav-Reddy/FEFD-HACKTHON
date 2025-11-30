import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Login.css';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password) { 
      setErr('Enter email and password'); 
      return; 
    }
    // mock auth: accept any credentials
    const user = { email };
    localStorage.setItem('user', JSON.stringify(user));
    navigate('/');
  }

  return (
    <div className="login-page">
      <div className="login-container">
        <h1>Login</h1>
        <p>Welcome back! Please login to your account</p>
        {err && <div className="login-error">{err}</div>}
        <div className="library-resources-header">
          <div className="resources-icon">📖</div>
          <h2>Access Library Resources</h2>
          <p>Explore books, journals, databases and more</p>
          <div className="resource-features">
            <span>📚 Books</span>
            <span>📰 Journals</span>
            <span>💾 Databases</span>
          </div>
        </div>
        <form onSubmit={handleSubmit} className="login-form">
          <input 
            type="email"
            value={email} 
            onChange={e => setEmail(e.target.value)} 
            placeholder="Email Address" 
          />
          <input 
            type="password"
            value={password} 
            onChange={e => setPassword(e.target.value)} 
            placeholder="Password" 
          />
          <button type="submit">Login</button>
        </form>
      </div>
    </div>
  )
}

export default Login;