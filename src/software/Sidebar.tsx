// @ts-nocheck
import React from 'react';
import './Sidebar.css';

const Sidebar = ({ setActive, role }) => {
  const isDirector = role === 'director';
  const isAdmin = true;//role === 'admin';
  const isEmployee = role === 'employee';

  return (
    <div className="sidebar">
      <div className="top-section">
        {/* Director and Admin see full project tools */}
        {(isDirector || isAdmin) && (
          <>
            <button onClick={() => setActive('dashboard')}>Dashboard</button>
            <button onClick={() => setActive('workspace')}>Project</button>
            <button onClick={() => setActive('members')}>Employees</button>
            <button onClick={() => setActive('achieved')}>Achieved</button>
            <button onClick={() => setActive('employeebox')}>Project List</button>
            <button onClick={() => setActive('noticeboard')}>Notice Board</button>
            <button onClick={() => setActive('settings')}>Settings</button>
          </>
        )}

        {/* Employee view only */}
        {isEmployee && (
          <>
            <button onClick={() => setActive('employeebox')}>Project List</button>
            <button onClick={() => setActive('noticeboard')}>Notice Board</button>
            <button onClick={() => setActive('settings')}>Settings</button>
          </>
        )}
      </div>

      {/* Admin section visible to both Admin and Director */}
      {(isAdmin || isDirector) && (
        <div className="bottom-section">
          <button onClick={() => setActive('admin')}>ADMIN</button>
          <button onClick={() => setActive('admin2')}>ADMIN PANEL 2</button>
        </div>
      )}
    </div>
  );
};

export default Sidebar;

