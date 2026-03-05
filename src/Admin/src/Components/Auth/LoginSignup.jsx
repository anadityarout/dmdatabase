import React, { useState } from "react";
import "./LoginSignup.css";

const USERS = {
  superadmin: {
    role: "Super Admin",
    userId: "superadmin",
    password: "123"
  },
  manager: {
    role: "Manager",
    userId: "manager",
    password: "123"
  },
  dataentry: {
    role: "Data Entry",
    userId: "dataentry",
    password: "123"
  },
  seo: {
    role: "SEO User",
    userId: "seo",
    password: "123"
  }
};

export default function LoginSignup({ onLogin }) {
  const [roleKey, setRoleKey] = useState("superadmin");
  const [userId, setUserId] = useState("superadmin");
  const [password, setPassword] = useState("");
  const [animate, setAnimate] = useState(false);
  const [loggedUser, setLoggedUser] = useState(null);

  const handleLogin = () => {
    const selectedUser = USERS[roleKey];

    if (password !== selectedUser.password) {
      alert("Invalid password");
      return;
    }

    const user = {
      role: selectedUser.role,
      userId: selectedUser.userId
    };

    localStorage.setItem("adminLoggedIn", "true");
    localStorage.setItem("user", JSON.stringify(user));

    setLoggedUser(user);
    setAnimate(true);
  };

  const handleSunAnimationEnd = () => {
    if (loggedUser) {
      onLogin(loggedUser);
    }
  };

  return (
    <div className={`login-wrapper ${animate ? "sunrise" : ""}`}>
      <div
        className={`sun ${animate ? "sun-animate" : ""}`}
        onAnimationEnd={handleSunAnimationEnd}
      ></div>

      <div className="mountain-back"></div>
      <div className="mountain-front"></div>

      <div className="login-container">
        <h2 className="title">Admin Dashboard</h2>

        <div className="form-group">
          <label>Role</label>
          <select
            value={roleKey}
            onChange={(e) => {
              const key = e.target.value;
              setRoleKey(key);
              setUserId(USERS[key].userId);
              setPassword("");
            }}
          >
            <option value="superadmin">Super Admin</option>
            <option value="manager">Manager</option>
            <option value="dataentry">Data Entry</option>
            <option value="seo">SEO User</option>
          </select>
        </div>

        <div className="form-group">
          <label>User ID</label>
          <input value={userId} readOnly />
        </div>

        <div className="form-group">
          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button className="login-btn" onClick={handleLogin}>
          Login
        </button>
      </div>
    </div>
  );
}