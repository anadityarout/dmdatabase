import React, { useState } from 'react';
import { createTask } from '../../api/api';  // ✅ API call to backend

const TaskForm = ({ onAddTask, projectDirector = "", selectedProjectId, onExit }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState('Pending');
  const [dueDate, setDueDate] = useState('');
  const [assignedEmployees, setAssignedEmployees] = useState([]);
  const [hoursWorked, setHoursWorked] = useState('');
  const [department, setDepartment] = useState('');
  const [readOnly, setReadOnly] = useState(false);
  const [hasExitedReadMode, setHasExitedReadMode] = useState(false);

  const employeeList = [
    "Bharti", "Shalabh Agarwal", "Ajay Sharma", "Dinesh Kumar Gupta", "Sunil Singh Gusain", "Rajneet Kaur",
    "Suresh Chandra", "Hema Singh", "Astha Rai", "Shubham Badola", "Sapna Rodiyal",
    "Harshita Upadhaya", "Zanul Zafer", "Ravi Kapoor", "Gaurav Kumar", "Karan Rathor",
    "Sonali Panwar", "Ajay Kumar Kamboj", "Rahul Kumar", "Vivek Pandey", "Anaditya Rout", "Arkapravo De","Shbhankar Mondal"
  ];

  const departments = [
    "Specifications", "Graphics", "Accounts", "CAD", "Studio", "Dialux Simulations", "Tender Review",
    "Admin", "BOQ", "IT", "Software Developer"
  ];

  // ✅ SUBMIT to MongoDB
  const handleSubmit = async (e) => {
  e.preventDefault();
  if (readOnly) return;

  const validHours = isNaN(parseFloat(hoursWorked)) ? 0 : parseFloat(hoursWorked);

  const newTask = {
    title,
    description,
    status,
    dueDate,
    hoursWorked: validHours,
    assignedTo: assignedEmployees,   // ✅ array of names (strings)
    department,
    projectId: selectedProjectId,    // ✅ match backend schema
    createdAt: new Date().toISOString(),
    statusPerPerson: {},
  };

  try {
    const savedTask = await createTask(newTask); // API call
    if (onAddTask) onAddTask(savedTask);
    resetForm();
  } catch (err) {
    console.error("❌ Error creating task:", err);
    alert("Failed to create task. Check backend.");
  }
};


  const resetForm = () => {
    setTitle('');
    setDescription('');
    setStatus('Pending');
    setDueDate('');
    setHoursWorked('');
    setAssignedEmployees([]);
    setDepartment('');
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

  const handleEmployeeAdd = (e) => {
    const val = e.target.value;
    if (val && !assignedEmployees.includes(val)) {
      setAssignedEmployees(prev => [...prev, val]);
    }
  };

  const handleEmployeeRemove = (emp) => {
    setAssignedEmployees(prev => prev.filter(e => e !== emp));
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

        {/* ✅ Department Selector */}
        <select
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
          required
          disabled={readOnly}
          style={inputStyle}
        >
          <option value="">Select Department</option>
          {departments.map((dept, idx) => (
            <option key={idx} value={dept}>{dept}</option>
          ))}
        </select>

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

        <input
          type="number"
          min="0"
          step="0.1"
          value={hoursWorked}
          onChange={(e) => setHoursWorked(e.target.value)}
          placeholder="Hours Worked"
          required
          disabled={readOnly}
          style={inputStyle}
        />

        <div style={{ marginTop: '10px' }}>
          <label>Assign Employees:</label><br />
          <select
            onChange={handleEmployeeAdd}
            disabled={readOnly}
            style={inputStyle}
          >
            <option value="">Select Employee</option>
            {employeeList.map((emp, idx) => (
              <option key={idx} value={emp}>{emp}</option>
            ))}
          </select>

          <ul style={{ listStyle: 'none', paddingLeft: '0', marginTop: '6px' }}>
            {assignedEmployees.map((emp, i) => (
              <li key={i} style={{ marginBottom: '4px' }}>
                {emp}
                {!readOnly && (
                  <button
                    type="button"
                    onClick={() => handleEmployeeRemove(emp)}
                    style={{
                      marginLeft: '10px',
                      backgroundColor: '#dc2626',
                      color: 'white',
                      border: 'none',
                      borderRadius: '4px',
                      padding: '2px 6px',
                      cursor: 'pointer'
                    }}
                  >
                    Remove
                  </button>
                )}
              </li>
            ))}
          </ul>
        </div>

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

      <div style={buttonRow}>
        <button type="submit" disabled={readOnly} style={buttonStyle}>➕ Add Task</button>
        <button type="button" onClick={() => setReadOnly(true)} style={readBtnStyle}>📘 Read</button>
        <button type="button" onClick={handleExitClick} style={exitBtnStyle}>❌ Exit</button>
      </div>
    </form>
  );
};

// Styles
const formContainer = {
  display: 'flex',
  flexDirection: 'column',
 maxHeight: '300px',
 width:'500px',
  border: '1px solid #ccc',
  borderRadius: '6px',
  backgroundColor: '#f9f9f9',
  padding: '8px',
};

const scrollArea = {
  flex: 1,
overflowY: 'auto',
  paddingRight: '6px',
};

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

const directorBoxStyle = {
  backgroundColor: '#e0f2fe',
  padding: '10px',
  border: '1px solid #60a5fa', 
  borderRadius: '6px',
  marginBottom: '12px',
  fontSize: '14px',
};

export default TaskForm;
