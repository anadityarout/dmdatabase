import React, { useState } from 'react';
import './LoginSignup.css';
import { loginUser, signupUser } from '../../api/api'; // ✅ Make sure path is correct

const LoginSignup = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [userId, setUserId] = useState('');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [role, setRole] = useState('employee');

  const handleLogin = async () => {
  try {
    if (userId === 'admin' && password === 'admin123') {
      const adminUser = { name: 'Super Admin', role: 'admin' };
      localStorage.setItem('user', JSON.stringify(adminUser));
      onLogin(adminUser);
      return;
    }

    const response = await loginUser({ userId, password });
    console.log('Login response:', response);

    if (response.token && response.user) {
      localStorage.setItem('token', response.token);
      localStorage.setItem('user', JSON.stringify(response.user));
      onLogin(response.user);
    } else if (response.error) {
      alert(`Login failed: ${response.error}`);
    } else {
      alert('Login failed. Please check credentials.');
    }
  } catch (err) {
    alert('Login error: ' + err.message);
  }
};

const handleSignup = async () => {
  try {
    if (!userId || !name || !password || !confirmPassword) {
      return alert('Please fill all fields');
    }

    if (password !== confirmPassword) {
      return alert('Passwords do not match');
    }

    const email = `${userId}@example.com`; // Email derived from userId

    const response = await signupUser({ name, email, userId, password, role });
    console.log('Signup response:', response);

    if (response.message === 'User registered') {
      alert('Signup successful! Now login.');
      setIsLogin(true);
    } else if (response.error) {
      alert(`Signup failed: ${response.error}`);
    } else {
      alert('Signup failed. Please try again.');
    }
  } catch (err) {
    alert('Signup error: ' + (err.message || 'Unknown error'));
  }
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
          This will be converted to your email:{' '}
          <strong>{userId}@example.com</strong>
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
        <>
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

          <div className="form-group">
            <label>Role:</label>
            <select value={role} onChange={(e) => setRole(e.target.value)}>
              <option value="employee">Employee</option>
              {/* Admins and directors are promoted manually */}
            </select>
          </div>
        </>
      )}

      <button className="login-btn" onClick={isLogin ? handleLogin : handleSignup}>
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
