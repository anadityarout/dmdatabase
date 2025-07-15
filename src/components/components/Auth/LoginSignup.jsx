import React, { useState } from 'react';
import './LoginSignup.css';

const LoginSignup = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [userId, setUserId] = useState('');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [role, setRole] = useState('employee');

  const handleLogin = () => {
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const matched = users.find(
      (u) => u.userId === userId && u.password === password
    );
    if (matched) {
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
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    onLogin(newUser);
  };

  return (
    <div className="login-container">
      <h2 className="title">{isLogin ? 'Login' : 'Signup'}</h2>

      {/* Name input - only for signup */}
      {!isLogin && (
        <div className="form-group">
          <label>Name :</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your full name"
            autoComplete="off"
          />
        </div>
      )}

      {/* User ID input - for both login and signup */}
      <div className="form-group">
        <label>User ID :</label>
        <input
          type="text"
          value={userId}
          onChange={(e) => setUserId(e.target.value)}
          placeholder="Enter your user ID"
          autoComplete="off"
          autoFocus
        />
      </div>

      {/* Password */}
      <div className="form-group">
        <label>Password :</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter password"
          autoComplete="new-password"
        />
      </div>

      {/* Confirm Password - only for signup */}
      {!isLogin && (
        <div className="form-group">
          <label>Confirm Password :</label>
          <input
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Re-enter password"
            className={confirmPassword && password !== confirmPassword ? 'error' : ''}
          />
          {confirmPassword && password !== confirmPassword && (
            <p style={{ color: 'red', marginTop: '5px', fontSize: '0.9rem' }}>
              Passwords do not match
            </p>
          )}
        </div>
      )}

      {/* Role Selection - only for signup */}
      {!isLogin && (
        <div className="form-group">
          <label>Role :</label>
          <select value={role} onChange={(e) => setRole(e.target.value)}>
            <option value="employee">Employee</option>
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