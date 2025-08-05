import React, { useEffect, useState } from 'react';
import './AdminPanel.css';
import {
  getEmployees,
  deleteEmployee,
  updateUserRole, // ✅ role update function
} from '../../api/api';

const AdminPanel2 = () => {
  const [allUsers, setAllUsers] = useState([]);
  const [viewFilter, setViewFilter] = useState('all');
  const [editedRoles, setEditedRoles] = useState({});

  // ✅ Fetch all users on mount
  const fetchUsers = async () => {
    try {
      const res = await getEmployees();
      setAllUsers(res);
    } catch (err) {
      console.error('❌ Failed to fetch users:', err);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // ✅ Extract userId from email (e.g. user@example.com → user)
  const extractUserId = (email) => email?.split('@')[0];

  // ✅ Handle role dropdown change
  const handleRoleChange = (userId, newRole) => {
    setEditedRoles((prev) => ({
      ...prev,
      [userId]: newRole,
    }));
  };

  // ✅ Confirm role update and call backend
  const handleConfirmRoleChange = async (userId) => {
    const newRole = editedRoles[userId];
    try {
      const res = await updateUserRole(userId, newRole);
      if (res.message === 'Role updated') {
        await fetchUsers(); // Refresh UI
        setEditedRoles((prev) => {
          const next = { ...prev };
          delete next[userId];
          return next;
        });
      } else {
        alert('Role update failed: ' + res.error);
      }
    } catch (err) {
      console.error('❌ Role update error:', err);
      alert('Error updating role.');
    }
  };

  // ✅ Handle employee deletion
  const handleDeleteUser = async (userId) => {
    const confirm = window.confirm('Are you sure you want to delete this user?');
    if (!confirm) return;

    try {
      const res = await deleteEmployee(userId);
      if (res.message === 'Employee deleted successfully') {
        const updated = allUsers.filter((u) => u._id !== userId);
        setAllUsers(updated);
      } else {
        alert('Deletion failed. Server did not confirm deletion.');
      }
    } catch (err) {
      console.error('❌ Delete failed:', err);
      alert('Failed to delete user. Please check backend.');
    }
  };

  // ✅ Apply role filter
  const filteredUsers = allUsers.filter((u) =>
    viewFilter === 'all' ? true : u.role === viewFilter
  );

  return (
    <div className="admin-panel">
      <div className="filter-buttons" style={{ margin: '20px 0' }}>
        <button onClick={() => setViewFilter('all')}>All Users</button>
        <button onClick={() => setViewFilter('employee')}>Employees</button>
        <button onClick={() => setViewFilter('director')}>Project Directors</button>
      </div>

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
                <tr key={user._id}>
                  <td>{user.name}</td>
                  <td>{extractUserId(user.email)}</td>
                  <td>
                    <select
                      value={editedRoles[user._id] || user.role}
                      onChange={(e) =>
                        handleRoleChange(user._id, e.target.value)
                      }
                    >
                      <option value="employee">Employee</option>
                      <option value="director">Project Director</option>
                    </select>
                    {editedRoles[user._id] &&
                      editedRoles[user._id] !== user.role && (
                        <button
                          className="confirm-btn"
                          onClick={() => handleConfirmRoleChange(user._id)}
                          style={{ marginLeft: '8px' }}
                        >
                          ✅ Confirm
                        </button>
                      )}
                  </td>
                  <td>
                    <button
                      className="delete-btn"
                      onClick={() => handleDeleteUser(user._id)}
                    >
                      🗑 Delete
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
