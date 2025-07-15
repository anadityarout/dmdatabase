import React from 'react';
import './Sidebar.css';

const Sidebar = ({ setActive, role }) => {
  return (
    <div className="sidebar">
      <div className="top-section">
        {/* Super Admin sees only admin tools */}
        {role === 'admin' && (
          <>
            <button onClick={() => setActive('admin')}>ADMIN</button>
            <button onClick={() => setActive('admin2')}>ADMIN PANEL 2</button>
          </>
        )}

        {/* Project Director sees everything */}
        {role === 'director' && (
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

        {/* Employee sees only limited options */}
        {role === 'employee' && (
          <>
            <button onClick={() => setActive('employeebox')}>Project List</button>
            <button onClick={() => setActive('noticeboard')}>Notice Board</button>
            <button onClick={() => setActive('settings')}>Settings</button>
          </>
        )}
      </div>

      {/* Optional: You can separate bottom section for directors only if needed */}
      {role === 'director' && (
        <div className="bottom-section">
          <button onClick={() => setActive('admin')}>ADMIN</button>
          <button onClick={() => setActive('admin2')}>ADMIN PANEL 2</button>
        </div>
      )}
    </div>
  );
};

export default Sidebar;
