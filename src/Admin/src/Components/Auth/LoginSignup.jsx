import React, { useState } from "react";
import "./LoginSignup.css";

/* ---------------- FIXED USERS ---------------- */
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
  }
};

const LoginSignup = ({ onLogin }) => {
  const [roleKey, setRoleKey] = useState("superadmin");
  const [userId, setUserId] = useState(USERS.superadmin.userId);
  const [password, setPassword] = useState("");

  /* ---------- LOGIN ---------- */
  const handleLogin = () => {
    const selectedUser = USERS[roleKey];

    if (password !== selectedUser.password) {
      return alert("Invalid password");
    }

    const loggedUser = {
      role: selectedUser.role,
      userId: selectedUser.userId
    };

    localStorage.setItem("adminLoggedIn", "true");
    localStorage.setItem("user", JSON.stringify(loggedUser));

    onLogin(loggedUser);
  };

  return (
    <div className="login-container">
      <h2 className="title">Admin Dashboard</h2>

      {/* ROLE DROPDOWN */}
      <div className="form-group">
        <label>Role:</label>
        <select
          value={roleKey}
          onChange={(e) => {
            const key = e.target.value;
            setRoleKey(key);
            setUserId(USERS[key].userId); // ⭐ AUTO SET USER ID
            setPassword("");              // optional reset
          }}
        >
          <option value="superadmin">Super Admin</option>
          <option value="manager">Manager</option>
          <option value="dataentry">Data Entry</option>
        </select>
      </div>

      {/* USER ID (READ ONLY) */}
      <div className="form-group">
        <label>User ID:</label>
        <input type="text" value={userId} readOnly />
      </div>

      {/* PASSWORD */}
      <div className="form-group">
        <label>Password:</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter password"
        />
      </div>

      <button className="login-btn" onClick={handleLogin}>
        Login
      </button>
    </div>
  );
};

export default LoginSignup;
