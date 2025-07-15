import React, { useEffect, useState } from 'react';
import './AdminPanel.css';

const AdminPanel2 = () => {
  const [allUsers, setAllUsers] = useState([]);
  const [viewFilter, setViewFilter] = useState('all');
  const [editedRoles, setEditedRoles] = useState({});

  // Load users from localStorage
  useEffect(() => {
    const users = JSON.parse(localStorage.getItem('users')) || [];
    setAllUsers(users);
  }, []);

  // Delete a user
  const handleDeleteUser = (userId) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      const updated = allUsers.filter((u) => u.userId !== userId);
      setAllUsers(updated);
      localStorage.setItem('users', JSON.stringify(updated));
    }
  };

  // Select role change
  const handleRoleChange = (userId, newRole) => {
    setEditedRoles((prev) => ({
      ...prev,
      [userId]: newRole,
    }));
  };

  // Confirm and apply role change
  const handleConfirmRoleChange = (userId) => {
    const updated = allUsers.map((u) =>
      u.userId === userId ? { ...u, role: editedRoles[userId] } : u
    );
    setAllUsers(updated);
    localStorage.setItem('users', JSON.stringify(updated));
    setEditedRoles((prev) => {
      const next = { ...prev };
      delete next[userId];
      return next;
    });
  };

  const filteredUsers = allUsers.filter((u) =>
    viewFilter === 'all' ? true : u.role === viewFilter
  );

  return (
    <div className="admin-panel">

      {/* Role Filters */}
      <div className="filter-buttons" style={{ margin: '20px 0' }}>
        <button onClick={() => setViewFilter('all')}>All Users</button>
        <button onClick={() => setViewFilter('employee')}>Employees</button>
        <button onClick={() => setViewFilter('director')}>Project Directors</button>
      </div>

      {/* User Table */}
      <div className="user-list">
        <h3>👥 Manage Users ({viewFilter})</h3>
        {filteredUsers.length === 0 ? (
          <p>No users in this category.</p>
        ) : (
          <table className="user-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>User ID</th>
                <th>Role</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((user) => (
                <tr key={user.userId}>
                  <td>{user.name}</td>
                  <td>{user.userId}</td>
                  <td>
                    <select
                      value={editedRoles[user.userId] || user.role}
                      onChange={(e) => handleRoleChange(user.userId, e.target.value)}
                    >
                      <option value="employee">Employee</option>
                      <option value="director">Project Director</option>
                    </select>
                    {editedRoles[user.userId] &&
                      editedRoles[user.userId] !== user.role && (
                        <button
                          className="confirm-btn"
                          onClick={() => handleConfirmRoleChange(user.userId)}
                        >
                          Confirm
                        </button>
                      )}
                  </td>
                  <td>
                    <button
                      className="delete-btn"
                      onClick={() => handleDeleteUser(user.userId)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default AdminPanel2;
