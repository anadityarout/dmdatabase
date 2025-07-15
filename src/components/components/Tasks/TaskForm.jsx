import React, { useState } from 'react';

const TaskForm = ({ onAddTask, employees = [], projectDirector = "", onExit }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState('Pending');
  const [dueDate, setDueDate] = useState('');
  const [assignedEmployees, setAssignedEmployees] = useState([]);
  const [includeProjectDirector, setIncludeProjectDirector] = useState(false);
  const [readOnly, setReadOnly] = useState(false);
  const [hasExitedReadMode, setHasExitedReadMode] = useState(false); // Track exit state

  const handleSubmit = (e) => {
    e.preventDefault();
    if (readOnly) return;

    const assignedTo = [...assignedEmployees];
    if (includeProjectDirector && projectDirector) {
      assignedTo.push(projectDirector);
    }

    const newTask = {
      title,
      description,
      status,
      dueDate,
      assignedTo,
    };

    onAddTask(newTask);

    // Reset form
    setTitle('');
    setDescription('');
    setStatus('Pending');
    setDueDate('');
    setAssignedEmployees([]);
    setIncludeProjectDirector(false);
    setReadOnly(false);
    setHasExitedReadMode(false);
  };

  const handleExitClick = () => {
    if (readOnly) {
      setReadOnly(false);
      setHasExitedReadMode(true); // now we're in editable state after read
    } else if (hasExitedReadMode) {
      // second exit after read mode
      if (onExit) onExit();
      setHasExitedReadMode(false);
    } else {
      // normal exit when not in read mode
      if (onExit) onExit();
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginTop: '15px' }}>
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
        style={inputStyle}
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

      {projectDirector && (
        <div style={{ marginBottom: '12px' }}>
          <label><strong>Assign to Project Director:</strong></label><br />
          <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <input
              type="checkbox"
              checked={includeProjectDirector}
              onChange={(e) => setIncludeProjectDirector(e.target.checked)}
              disabled={readOnly}
            />
            {projectDirector}
          </label>
        </div>
      )}

      <div style={{ display: 'flex', gap: '8px', marginTop: '10px' }}>
        <button type="submit" disabled={readOnly} style={buttonStyle}>
          Add Task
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

const inputStyle = {
  display: 'block',
  marginBottom: '10px',
  width: '100%',
  padding: '8px',
  borderRadius: '4px',
  border: '1px solid #ccc',
};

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

export default TaskForm;
