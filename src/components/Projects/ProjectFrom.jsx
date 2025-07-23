import React, { useState, useEffect } from 'react';

const ProjectForm = ({ onAddProject, onExit, currentUser }) => {
  const [title, setTitle] = useState('');
  const [status, setStatus] = useState('Pending');
  const [day, setDay] = useState('');
  const [projectDate, setProjectDate] = useState('');
  const [department, setDepartment] = useState('');
  const [seniors, setSeniors] = useState([]);
  const [projectDirectorsSelected, setProjectDirectorsSelected] = useState([]);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [readOnly, setReadOnly] = useState(false);

  const projectDirectors = [
    "Harmeet Singh Issar", "Bharti Chhabra", "Dinesh Gupta", "Nivedita Sehrawat", "Ajay Sharma",
    "Prachi Laud", "Sunil Gussain"
  ];

  const departments = [
    "Specifications", "Graphics", "Accounts", "CAD", "Studio", "Dialux Simulations", "Tender Review",
    "Admin", "BOQ", "IT", "Software Developer"
  ];

  useEffect(() => {
    const now = new Date();
    const dayString = new Intl.DateTimeFormat('en-US', { weekday: 'long' }).format(now);
    setDay(dayString);
    setProjectDate(now.toISOString().split('T')[0]);

    if (currentUser?.role === 'director' && currentUser.name) {
      setProjectDirectorsSelected([currentUser.name]);
    }
  }, [currentUser]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (readOnly) return;

    const newProject = {
      title: title.trim(),
      status,
      projectDate,
      day,
      department,
      projectDirector: projectDirectorsSelected,
      seniors,
      startDate,
      endDate,
      createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      tasks: []
    };

    onAddProject(newProject);

    // Reset form
    setTitle('');
    setStatus('Pending');
    setDepartment('');
    setProjectDirectorsSelected(currentUser?.role === 'director' ? [currentUser.name] : []);
    setSeniors([]);
    setStartDate('');
    setEndDate('');
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginTop: '20px' }}>
      <select value={status} onChange={e => setStatus(e.target.value)} disabled={readOnly}>
        <option>Pending</option>
        <option>In Progress</option>
        <option>Completed</option>
      </select>

      <div style={{ marginTop: '10px' }}>
        <label><strong>Day:</strong> {day} | <strong>Date:</strong> {projectDate}</label>
      </div>

      <div style={{ marginTop: '10px' }}>
        <label>Start Date:</label><br />
        <input
          type="date"
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
          required
          disabled={readOnly}
        />
      </div>

      <div style={{ marginTop: '10px' }}>
        <label>End Date:</label><br />
        <input
          type="date"
          value={endDate}
          onChange={(e) => setEndDate(e.target.value)}
          required
          disabled={readOnly}
          min={startDate}
        />
      </div>

      <div style={{ marginTop: '10px' }}>
        <label>Department:</label><br />
        <select
          value={department}
          onChange={e => setDepartment(e.target.value)}
          disabled={readOnly}
          required
        >
          <option value="">Select Department</option>
          {departments.map((dept, idx) => (
            <option key={idx} value={dept}>{dept}</option>
          ))}
        </select>
      </div>

      <div style={{ marginTop: '10px' }}>
        <label>Project Director:</label><br />
        <select
          onChange={e => {
            const val = e.target.value.trim();
            if (val && !projectDirectorsSelected.includes(val)) {
              setProjectDirectorsSelected(prev => [...prev, val]);
            }
          }}
          disabled={readOnly}
        >
          <option value="">Select Director</option>
          {projectDirectors.map((dir, idx) => (
            <option key={idx} value={dir}>{dir}</option>
          ))}
        </select>

        <ul style={{ listStyle: 'none', padding: 0 }}>
          {projectDirectorsSelected.map((dir, i) => (
            <li key={i}>
              {dir}
              {!readOnly && (
                <button
                  type="button"
                  onClick={() => setProjectDirectorsSelected(prev => prev.filter(d => d !== dir))}
                  style={{ marginLeft: '10px', color: 'red' }}
                >
                  Remove
                </button>
              )}
            </li>
          ))}
        </ul>
      </div>

      <div style={{ marginTop: '12px', display: 'flex', gap: '8px' }}>
        <button type="submit" disabled={readOnly}>Add Project</button>

        <button
          type="button"
          onClick={() => setReadOnly(true)}
          style={{ backgroundColor: '#f59e0b', color: 'white' }}
        >
          📘 Read
        </button>

        <button
          type="button"
          onClick={() => {
            if (readOnly) {
              setReadOnly(false);
            } else {
              onExit();
            }
          }}
          style={{ backgroundColor: '#dc2626', color: 'white' }}
        >
          ❌ Exit
        </button>
      </div>
    </form>
  );
};

export default ProjectForm;
