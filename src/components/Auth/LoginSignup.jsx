import React, { useState, useEffect } from 'react';
import './LoginSignup.css';

const LoginSignup = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [userId, setUserId] = useState('');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [role, setRole] = useState('employee');

  const handleLogin = () => {
    // Super Admin Login (hardcoded)
    if (userId === 'admin' && password === 'admin123') {
      const adminUser = { userId: 'admin', name: 'Super Admin', role: 'admin' };
      localStorage.setItem('rememberedUser', JSON.stringify(adminUser));
      onLogin(adminUser);
      return;
    }

    const users = JSON.parse(localStorage.getItem('users')) || [];
    const matched = users.find(
      (u) => u.userId === userId && u.password === password
    );

    if (matched) {
      localStorage.setItem('rememberedUser', JSON.stringify(matched));
      onLogin(matched);
    } else {
      alert('Invalid User ID or Password');
    }
  };

  const handleSignup = () => {
    if (!userId || !name || !password || !confirmPassword) {
      alert('Please fill all fields');
      return;
    }

    if (password !== confirmPassword) {
      alert('Passwords do not match');
      return;
    }

    const users = JSON.parse(localStorage.getItem('users')) || [];
    const exists = users.find((u) => u.userId === userId);

    if (exists) {
      alert('User already exists');
      return;
    }

    const newUser = { userId, name, password, role };
    const updatedUsers = [...users, newUser];
    localStorage.setItem('users', JSON.stringify(updatedUsers));
    localStorage.setItem('rememberedUser', JSON.stringify(newUser));
    onLogin(newUser); // Auto-login after signup
  };

  return (
    <div className="login-container">
      <h2 className="title">{isLogin ? 'Login' : 'Signup'}</h2>

      {!isLogin && (
        <div className="form-group">
          <label>Name:</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your full name"
            autoComplete="off"
          />
        </div>
      )}

      <div className="form-group">
        <label>User ID:</label>
        <input
          type="text"
          value={userId}
          onChange={(e) =>
            setUserId(e.target.value.replace(/\s+/g, '').toLowerCase())
          }
          placeholder="Enter your user ID"
          autoComplete="off"
          autoFocus
        />
        <small style={{ color: '#888' }}>
          User ID must be lowercase with no spaces
        </small>
      </div>

      <div className="form-group">
        <label>Password:</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter password"
        />
      </div>

      {!isLogin && (
        <div className="form-group">
          <label>Confirm Password:</label>
          <input
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Re-enter password"
            className={
              confirmPassword && password !== confirmPassword ? 'error' : ''
            }
          />
          {confirmPassword && password !== confirmPassword && (
            <p style={{ color: 'red', marginTop: '5px', fontSize: '0.9rem' }}>
              Passwords do not match
            </p>
          )}
        </div>
      )}

      {!isLogin && (
        <div className="form-group">
          <label>Role:</label>
          <select value={role} onChange={(e) => setRole(e.target.value)}>
            <option value="employee">Employee</option>
            {/* Project Directors should be promoted manually via Admin */}
          </select>
        </div>
      )}

      <button
        className="login-btn"
        onClick={isLogin ? handleLogin : handleSignup}
      >
        {isLogin ? 'Login' : 'Signup'}
      </button>

      <p style={{ textAlign: 'center', marginTop: '10px' }}>
        {isLogin ? "Don't have an account?" : 'Already have an account?'}{' '}
        <span
          style={{ color: '#6366f1', cursor: 'pointer', fontWeight: 'bold' }}
          onClick={() => {
            setIsLogin(!isLogin);
            setUserId('');
            setName('');
            setPassword('');
            setConfirmPassword('');
          }}
        >
          {isLogin ? 'Signup' : 'Login'}
        </span>
      </p>
    </div>
  );
};

export default LoginSignup;
