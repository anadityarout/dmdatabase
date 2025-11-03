import React, { useState } from 'react';
import type { CSSProperties, ChangeEvent, FormEvent } from 'react';
import { CreateTask } from '../network/Task';

/** ===== Domain types ===== */
export type TaskStatus = 'Pending' | 'In Progress' | 'Completed';

export interface TaskDetails {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  dueDate: string;                 // ISO yyyy-mm-dd
  hoursWorked: number;             // parsed from input
  assignedTo: string[];            // employee names
  department: string;              // one of departments list
  projectId: string;               // selectedProjectId
  createdAt: string;               // ISO string
  statusPerPerson: Record<string, TaskStatus>;
  version: number;
}

export interface TaskFormProps {
  onAddTask?: (savedTask: TaskDetails) => void;
  directors?: string[];
  selectedProjectId: string;
  onExit?: () => void;
}

/** If your CreateTask doesn't have types, you can declare:
 * declare function CreateTask(task: NewTaskPayload): Promise<unknown>;
 */

const TaskForm: React.FC<TaskFormProps> = ({
  onAddTask,
  directors: projectDirector = '',
  selectedProjectId,
  onExit,
}) => {
  const [title, setTitle] = useState<string>('');
  const [description, setDescription] = useState<string>('');
  const [status, setStatus] = useState<TaskStatus>('Pending');
  const [dueDate, setDueDate] = useState<string>('');
  const [assignedEmployees, setAssignedEmployees] = useState<string[]>([]);
  const [hoursWorked, setHoursWorked] = useState<string>('');
  const [department, setDepartment] = useState<string>('');
  const [readOnly, setReadOnly] = useState<boolean>(false);
  const [hasExitedReadMode, setHasExitedReadMode] = useState<boolean>(false);

  const employeeList: string[] = [
    'Bharti', 'Shalabh Agarwal', 'Ajay Sharma', 'Dinesh Kumar Gupta', 'Sunil Singh Gusain', 'Rajneet Kaur',
    'Suresh Chandra', 'Hema Singh', 'Astha Rai', 'Shubham Badola', 'Sapna Rodiyal',
    'Harshita Upadhaya', 'Zanul Zafer', 'Ravi Kapoor', 'Gaurav Kumar', 'Karan Rathor',
    'Sonali Panwar', 'Ajay Kumar Kamboj', 'Rahul Kumar', 'Vivek Pandey', 'Anaditya Rout', 'Arkapravo De', 'Shbhankar Mondal',
  ];

  const departments: string[] = [
    'Specifications', 'Graphics', 'Accounts', 'CAD', 'Studio', 'Dialux Simulations', 'Tender Review',
    'Admin', 'BOQ', 'IT', 'Software Developer',
  ];

  // ✅ SUBMIT to backend
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (readOnly) return;

    const parsedHours = Number.parseFloat(hoursWorked);
    const validHours = Number.isNaN(parsedHours) ? 0 : parsedHours;

    const newTask: TaskDetails = {
      id: title + "-" + Date.now(),
      title,
      description,
      status,
      dueDate,
      hoursWorked: validHours,
      assignedTo: assignedEmployees,
      department,
      projectId: selectedProjectId,
      createdAt: new Date().toISOString(),
      statusPerPerson: {},
      version: 0
    };

    try {
      console.log(JSON.stringify(newTask));
      console.log(newTask.id + " 123");
      const savedTask = await CreateTask(newTask);
      onAddTask?.(savedTask);
      resetForm();
    } catch (err) {
      console.error('✖ Error creating task:', err);
      alert('Failed to create task. Check backend.');
    }
  };

  const resetForm = (): void => {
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

  const handleExitClick = (): void => {
    if (readOnly) {
      setReadOnly(false);
      setHasExitedReadMode(true);
    } else if (hasExitedReadMode) {
      onExit?.();
      setHasExitedReadMode(false);
    } else {
      onExit?.();
    }
  };

  const handleEmployeeAdd = (e: ChangeEvent<HTMLSelectElement>): void => {
    const val = e.target.value;
    if (val && !assignedEmployees.includes(val)) {
      setAssignedEmployees(prev => [...prev, val]);
    }
  };

  const handleEmployeeRemove = (emp: string): void => {
    setAssignedEmployees(prev => prev.filter(e => e !== emp));
  };

  return (
    <form onSubmit={handleSubmit} style={formContainer}>
      <div style={scrollArea}>
        <h4>Create Task</h4>

        <input
          type="text"
          value={title}
          onChange={(e: ChangeEvent<HTMLInputElement>) => setTitle(e.target.value)}
          placeholder="Task Title"
          required
          disabled={readOnly}
          style={inputStyle}
        />

        <textarea
          value={description}
          onChange={(e: ChangeEvent<HTMLTextAreaElement>) => setDescription(e.target.value)}
          placeholder="Task Description"
          required
          disabled={readOnly}
          style={{ ...inputStyle, height: '60px' }}
        />

        {/* ✅ Department Selector */}
        <select
          value={department}
          onChange={(e: ChangeEvent<HTMLSelectElement>) => setDepartment(e.target.value)}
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
          onChange={(e: ChangeEvent<HTMLSelectElement>) => setStatus(e.target.value as TaskStatus)}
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
          onChange={(e: ChangeEvent<HTMLInputElement>) => setDueDate(e.target.value)}
          required
          disabled={readOnly}
          style={inputStyle}
        />

        <input
          type="number"
          min="0"
          step="0.1"
          value={hoursWorked}
          onChange={(e: ChangeEvent<HTMLInputElement>) => setHoursWorked(e.target.value)}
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

          <ul style={{ listStyle: 'none', paddingLeft: 0, marginTop: '6px' }}>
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
                      cursor: 'pointer',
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
        <button type="button" onClick={() => setReadOnly(true)} style={readBtnStyle}>📖 Read</button>
        <button type="button" onClick={handleExitClick} style={exitBtnStyle}>✖ Exit</button>
      </div>
    </form>
  );
};

/** ===== Styles (typed) ===== */
const formContainer: CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  maxHeight: '300px',
  width: '500px',
  border: '1px solid #ccc',
  borderRadius: '6px',
  backgroundColor: '#f9f9f9',
  padding: '8px',
};

const scrollArea: CSSProperties = {
  flex: 1,
  overflowY: 'auto',
  paddingRight: '6px',
};

const buttonRow: CSSProperties = {
  display: 'flex',
  gap: '8px',
  marginTop: '10px',
  paddingTop: '8px',
  borderTop: '1px solid #ddd',
  background: '#f9f9f9',
  position: 'sticky',
  bottom: 0,
};

const inputStyle: CSSProperties = {
  display: 'block',
  marginBottom: '10px',
  width: '100%',
  padding: '8px',
  borderRadius: '4px',
  border: '1px solid #ccc',
};

const buttonStyle: CSSProperties = {
  padding: '8px 16px',
  backgroundColor: '#2563eb',
  color: '#fff',
  border: 'none',
  borderRadius: '6px',
  cursor: 'pointer',
};

const readBtnStyle: CSSProperties = {
  ...buttonStyle,
  backgroundColor: '#f59e0b',
};

const exitBtnStyle: CSSProperties = {
  ...buttonStyle,
  backgroundColor: '#dc2626',
};

const directorBoxStyle: CSSProperties = {
  backgroundColor: '#e0f2fe',
  padding: '10px',
  border: '1px solid #60a5fa',
  borderRadius: '6px',
  marginBottom: '12px',
  fontSize: '14px',
};

export default TaskForm;
