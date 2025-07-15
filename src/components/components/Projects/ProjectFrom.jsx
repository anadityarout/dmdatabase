import React, { useState, useEffect } from 'react';

const ProjectForm = ({ onAddProject, onExit }) => {
  const [title, setTitle] = useState('');
  const [status, setStatus] = useState('Pending');
  const [day, setDay] = useState('');
  const [projectDate, setProjectDate] = useState('');
  const [department, setDepartment] = useState('');
  const [employeeListSelected, setEmployeeListSelected] = useState([]);
  const [seniors, setSeniors] = useState([]);
  const [projectDirectorsSelected, setProjectDirectorsSelected] = useState([]);
  const [hoursWorked, setHoursWorked] = useState('');
  const [readOnly, setReadOnly] = useState(false);

  const employeeList = [
    "Bharti", "Shalabh Agarwal", "Ajay Sharma", "Dinesh Kumar Gupta", "Sunil Singh Gusain", "Rajneet Kaur",
    "Suresh Chandra", "Hema Singh", "Astha Rai", "Shubham Badola", "Sapna Rodiyal",
    "Harshita Upadhaya", "Zanul Zafer", "Ravi Kapoor", "Gaurav Kumar", "Karan Rathor",
    "Sonali Panwar", "Ajay Kumar Kamboj", "Rahul Kumar", "Vivek Pandey", "Anaditya Rout", "Arkapravo De"
  ];

  const projectDirectors = [
    "Harmeet Singh Issar", "Bharti Chhabra", "Dinesh Gupta", "Nivedita Sehrawat", "Ajay Sharma",
    "Prachi Laud", "Sunil Gussain"
  ];

  const departments = [
    "Specifications ", "Graphics", "Accounts", "CAD", "Studio", "Dialux  Simulations", "Tender Review",
    "Admin", "BOQ", "IT", "Software Developer"
  ];

  useEffect(() => {
    const now = new Date();
    const dayOptions = { weekday: 'long' };
    const dayString = new Intl.DateTimeFormat('en-US', dayOptions).format(now);
    setDay(dayString);
    setProjectDate(now.toISOString().split('T')[0]);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (readOnly) return;

    const newProject = {
      title,
      status,
      projectDate,
      day,
      department,
      projectDirector: projectDirectorsSelected,
      employees: employeeListSelected,
      seniors,
      hoursWorked,
      createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      tasks: []
    };

    onAddProject(newProject);

    // Reset
    setTitle('');
    setStatus('Pending');
    setDepartment('');
    setProjectDirectorsSelected([]);
    setEmployeeListSelected([]);
    setSeniors([]);
    setHoursWorked('');
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginTop: '20px' }}>
      <h3>Create Project</h3>

      <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Project Name" required disabled={readOnly} />
      
      <select value={status} onChange={e => setStatus(e.target.value)} disabled={readOnly}>
        <option>Pending</option>
        <option>In Progress</option>
        <option>Completed</option>
      </select>

      <div style={{ marginTop: '10px' }}>
        <label><strong>Day:</strong> {day} | <strong>Date:</strong> {projectDate}</label>
      </div>

      <div style={{ marginTop: '10px' }}>
        <label>Department:</label><br />
        <select value={department} onChange={e => setDepartment(e.target.value)} disabled={readOnly} required>
          <option value="">Select Department</option>
          {departments.map((dept, idx) => (
            <option key={idx} value={dept}>{dept}</option>
          ))}
        </select>
      </div>

      <div style={{ marginTop: '10px' }}>
        <label>Employee:</label><br />
        <select onChange={e => {
          const val = e.target.value;
          if (val && !employeeListSelected.includes(val)) {
            setEmployeeListSelected(prev => [...prev, val]);
          }
        }} disabled={readOnly}>
          <option value="">Select Employee</option>
          {employeeList.map((emp, idx) => (
            <option key={idx} value={emp}>{emp}</option>
          ))}
        </select>
        {employeeListSelected.map((emp, i) => (
          <li key={i}>
            {emp}
            {!readOnly && (
              <button type="button" onClick={() => setEmployeeListSelected(prev => prev.filter(e => e !== emp))}>Remove</button>
            )}
          </li>
        ))}
      </div>

      <div style={{ marginTop: '10px' }}>
        <label>Project Director:</label><br />
        <select onChange={e => {
          const val = e.target.value;
          if (val && !projectDirectorsSelected.includes(val)) {
            setProjectDirectorsSelected(prev => [...prev, val]);
          }
        }} disabled={readOnly}>
          <option value="">Select Director</option>
          {projectDirectors.map((dir, idx) => (
            <option key={idx} value={dir}>{dir}</option>
          ))}
        </select>
        {projectDirectorsSelected.map((dir, i) => (
          <li key={i}>
            {dir}
            {!readOnly && (
              <button type="button" onClick={() => setProjectDirectorsSelected(prev => prev.filter(d => d !== dir))}>Remove</button>
            )}
          </li>
        ))}
      </div>

      <input
        style={{ marginTop: '10px' }}
        value={hoursWorked}
        onChange={e => setHoursWorked(e.target.value)}
        placeholder="Hours Worked"
        disabled={readOnly}
      />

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
              setReadOnly(false); // First click disables read mode
            } else {
              onExit(); // Second click exits form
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
