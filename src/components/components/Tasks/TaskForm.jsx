import React, { useState } from 'react';

const TaskForm = ({ onAddTask, employees = [], projectDirector = "", onExit }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState('Pending');
  const [dueDate, setDueDate] = useState('');
  const [assignedEmployees, setAssignedEmployees] = useState([]);
  const [readOnly, setReadOnly] = useState(false);
  const [hasExitedReadMode, setHasExitedReadMode] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (readOnly) return;

    const newTask = {
      title,
      description,
      status,
      dueDate,
      assignedTo: assignedEmployees,
    };

    onAddTask(newTask);
    resetForm();
  };

  const resetForm = () => {
    setTitle('');
    setDescription('');
    setStatus('Pending');
    setDueDate('');
    setAssignedEmployees([]);
    setReadOnly(false);
    setHasExitedReadMode(false);
  };

  const handleExitClick = () => {
    if (readOnly) {
      setReadOnly(false);
      setHasExitedReadMode(true);
    } else if (hasExitedReadMode) {
      if (onExit) onExit();
      setHasExitedReadMode(false);
    } else {
      if (onExit) onExit();
    }
  };

  return (
    <form onSubmit={handleSubmit} style={formContainer}>
      <div style={scrollArea}>
        <h4>Create Task</h4>

        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Task Title"
          required
          disabled={readOnly}
          style={inputStyle}
        />

        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Task Description"
          required
          disabled={readOnly}
          style={{ ...inputStyle, height: '60px' }}
        />

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          disabled={readOnly}
          style={inputStyle}
        >
          <option>Pending</option>
          <option>In Progress</option>
          <option>Completed</option>
        </select>

        <input
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          required
          disabled={readOnly}
          style={inputStyle}
        />

        <div style={{ marginBottom: '12px' }}>
          <label><strong>Assign to Employees:</strong></label><br />
          <select
            multiple
            value={assignedEmployees}
            onChange={(e) =>
              setAssignedEmployees(Array.from(e.target.selectedOptions, opt => opt.value))
            }
            disabled={readOnly}
            style={{ ...inputStyle, minHeight: '80px' }}
          >
            {employees.map((emp, idx) => (
              <option key={idx} value={emp}>{emp}</option>
            ))}
          </select>
        </div>

        {/* ✅ Show Project Directors in a table/list box */}
        {projectDirector && (
          <div style={directorBoxStyle}>
            <strong>Assigned Project Director(s):</strong>
            <ul style={{ marginTop: '6px', paddingLeft: '20px' }}>
              {Array.isArray(projectDirector)
                ? projectDirector.map((dir, i) => <li key={i}>{dir}</li>)
                : <li>{projectDirector}</li>}
            </ul>
          </div>
        )}
      </div>

      {/* Fixed button row below scroll area */}
      <div style={buttonRow}>
        <button type="submit" disabled={readOnly} style={buttonStyle}>
          ➕ Add Task
        </button>
        <button type="button" onClick={() => setReadOnly(true)} style={readBtnStyle}>
          📘 Read
        </button>
        <button type="button" onClick={handleExitClick} style={exitBtnStyle}>
          ❌ Exit
        </button>
      </div>
    </form>
  );
};

// Full container
const formContainer = {
  display: 'flex',
  flexDirection: 'column',
  maxHeight: '320px',
  border: '1px solid #ccc',
  borderRadius: '6px',
  backgroundColor: '#f9f9f9',
  padding: '8px',
};

// Scrollable content area
const scrollArea = {
  flex: 1,
  overflowY: 'auto',
  paddingRight: '6px',
};

// Fixed button row
const buttonRow = {
  display: 'flex',
  gap: '8px',
  marginTop: '10px',
  paddingTop: '8px',
  borderTop: '1px solid #ddd',
  background: '#f9f9f9',
  position: 'sticky',
  bottom: 0,
};

// Inputs
const inputStyle = {
  display: 'block',
  marginBottom: '10px',
  width: '100%',
  padding: '8px',
  borderRadius: '4px',
  border: '1px solid #ccc',
};

// Buttons
const buttonStyle = {
  padding: '8px 16px',
  backgroundColor: '#2563eb',
  color: '#fff',
  border: 'none',
  borderRadius: '6px',
  cursor: 'pointer',
};

const readBtnStyle = {
  ...buttonStyle,
  backgroundColor: '#f59e0b',
};

const exitBtnStyle = {
  ...buttonStyle,
  backgroundColor: '#dc2626',
};

// Project director box
const directorBoxStyle = {
  backgroundColor: '#e0f2fe',
  padding: '10px',
  border: '1px solid #60a5fa',
  borderRadius: '6px',
  marginBottom: '12px',
  fontSize: '14px',
};

export default TaskForm;
