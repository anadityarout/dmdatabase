// @ts-nocheck
import React, { useState, ChangeEvent } from 'react';
import './LoginSignup.css';
import { LoginUser } from '../network/User';
import { StorageKeys } from '../storage/StorageUtils';
import { Role, User } from './EmployeesList';

export interface SignupResponse {
  message?: string; // e.g., "User registered"
  error?: string;
}

export interface LoginSignupProps {
  onLogin: (user: User) => void;
}

/** If your ../network/User file isn't typed, you can add ambient declarations:
 * declare function LoginUser(userId: string, password: string, newUser: boolean): Promise<LoginResponse>;
 * declare function UpdateUser(userId: string, password: string, role: Role): Promise<SignupResponse>;
 */

const LoginSignup: React.FC<LoginSignupProps> = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState<boolean>(true);
  const [userId, setUserId] = useState<string>('');
  const [name, setName] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [confirmPassword, setConfirmPassword] = useState<string>('');
  const [role, setRole] = useState(Role.EMPLOYEE);

  const handleLogin = () => {
    LoginUser(userId, password, false)
      .then(result => {
        localStorage.setItem(StorageKeys.user, JSON.stringify(result));
        onLogin(result);
      })
      .catch(error => {
        alert(`Login failed: ${error}`);
      })
  };

  // const handleSignup = async (): Promise<void> => {
  //   try {
  //     if (!userId || !name || !password || !confirmPassword) {
  //       alert('Please fill all fields');
  //       return;
  //     }

  //     if (password !== confirmPassword) {
  //       alert('Passwords do not match');
  //       return;
  //     }

  //     // If you actually need email, compute it here (currently unused).
  //     // const email = `${userId}@example.com`;

  //     const response: SignupResponse = await UpdateUser(userId, password, role);
  //     console.log('Signup response:', response);

  //     if (response.message === 'User registered') {
  //       alert('Signup successful! Now login.');
  //       setIsLogin(true);
  //     } else if (response.error) {
  //       alert(`Signup failed: ${response.error}`);
  //     } else {
  //       alert('Signup failed. Please try again.');
  //     }
  //   } catch (err: unknown) {
  //     const message = err instanceof Error ? err.message : 'Unknown error';
  //     alert('Signup error: ' + message);
  //   }
  // };

  const onUserIdChange = (e: ChangeEvent<HTMLInputElement>): void => {
    setUserId(e.target.value.replace(/\s+/g, '').toLowerCase());
  };

  const onRoleChange = (e: ChangeEvent<HTMLSelectElement>): void => {
    setRole(Role[e.target.value]);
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
            onChange={(e: ChangeEvent<HTMLInputElement>) => setName(e.target.value)}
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
          onChange={onUserIdChange}
          placeholder="Enter your user ID"
          autoComplete="off"
          autoFocus
        />
      </div>

      <div className="form-group">
        <label>Password:</label>
        <input
          type="password"
          value={password}
          onChange={(e: ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)}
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
              onChange={(e: ChangeEvent<HTMLInputElement>) => setConfirmPassword(e.target.value)}
              placeholder="Re-enter password"
              className={confirmPassword && password !== confirmPassword ? 'error' : ''}
            />
            {confirmPassword && password !== confirmPassword && (
              <p style={{ color: 'red', marginTop: '5px', fontSize: '0.9rem' }}>
                Passwords do not match
              </p>
            )}
          </div>

          <div className="form-group">
            <label>Role:</label>
            <select value={role} onChange={onRoleChange}>
              <option value="employee">Employee</option>
              {/* Admins and directors are promoted manually */}
            </select>
          </div>
        </>
      )}

      <button
        className="login-btn"
        onClick={handleLogin}
        type="button"
      >
        {isLogin ? 'Login' : 'Signup'}
      </button>

    </div>
  );
};

export default LoginSignup;
