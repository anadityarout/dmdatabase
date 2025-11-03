// @ts-nocheck
import React, { useEffect, useState } from 'react';
import './AdminPanel.css';
import { DeleteUser, GetAllUsers, UpdateUserRole } from '../network/User';
import { User } from './EmployeesList';

const AdminPanel2 = () => {
  const [allUsers, setAllUsers] = useState<User[]>([]);
  const [viewFilter, setViewFilter] = useState('all');
  const [editedRoles, setEditedRoles] = useState({});

  // âœ… Fetch all users on mount
  const fetchUsers = () => {
    GetAllUsers()
      .then(users => {
        setAllUsers(users);
      })
      .catch(error => {
        console.error('Failed to fetch users:', error);
        alert("Error fetching users")
      })
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // âœ… Extract userId from email (e.g. user@example.com â†’ user)
  const extractUserId = (email) => email?.split('@')[0];

  // âœ… Handle role dropdown change
  const handleRoleChange = (userId, newRole) => {
    setEditedRoles((prev) => ({
      ...prev,
      [userId]: newRole,
    }));
  };

  // âœ… Confirm role update and call backend
  const handleConfirmRoleChange = async (user: User) => {
    const newRole = editedRoles[user.userId];
    UpdateUserRole(user.userId, newRole)
      .then(result => {
        // refresh users
      })
      .catch(error => {
        alert('Error updating role.');
        console.log("Error updating user: " + error)
      });
  };

  // âœ… Handle employee deletion
  const handleDeleteUser = async (userId) => {
    const confirm = window.confirm('Are you sure you want to delete this user?');
    if (!confirm) return;

    try {
      const res = await DeleteUser(userId);
      if (res.message === 'Employee deleted successfully') {
        const updated = allUsers.filter((u) => u.userId !== userId);
        setAllUsers(updated);
      } else {
        alert('Deletion failed. Server did not confirm deletion.');
      }
    } catch (err) {
      console.error('âŒ Delete failed:', err);
      alert('Failed to delete user. Please check backend.');
    }
  };

  // âœ… Apply role filter
  const filteredUsers = allUsers.filter((u) =>
    viewFilter === 'all' ? true : u.role.toString() === viewFilter
  );

  return (
    <div className="admin-panel">
      <div className="filter-buttons" style={{ margin: '20px 0' }}>
        <button onClick={() => setViewFilter('all')}>All Users</button>
        <button onClick={() => setViewFilter('employee')}>Employees</button>
        <button onClick={() => setViewFilter('director')}>Project Directors</button>
      </div>

      <div className="user-list">
        <h3>ðŸ‘¥ Manage Users ({viewFilter})</h3>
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
                  <td>{extractUserId(user.userId)}</td>
                  <td>
                    <select
                      value={editedRoles[user.userId] || user.role}
                      onChange={(e) =>
                        handleRoleChange(user.userId, e.target.value)
                      }
                    >
                      <option value="employee">Employee</option>
                      <option value="director">Project Director</option>
                    </select>
                    {editedRoles[user.userId] &&
                      editedRoles[user.userId] !== user.role && (
                        <button
                          className="confirm-btn"
                          onClick={() => handleConfirmRoleChange(user)}
                          style={{ marginLeft: '8px' }}
                        >
                          âœ… Confirm
                        </button>
                      )}
                  </td>
                  <td>
                    <button
                      className="delete-btn"
                      onClick={() => handleDeleteUser(user.userId)}
                    >
                      ðŸ—‘ Delete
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

