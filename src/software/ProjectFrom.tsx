import React, { useEffect, useState } from 'react';
import { CreateProject } from '../network/Projects';
import { getUuid } from 'pdfjs-dist';
import { Task } from './App';
import { Role, User } from './EmployeesList';

enum Status {
  'Pending',
  'In Progress',
  'Completed'
}

export interface ProjectDetails {
  id: string;
  title: string;
  status: Status;
  projectDate: string;
  day: string;
  projectDirector: string[];
  seniors: string[];
  startDate: string;
  endDate: string;
  createdAt: string;
  tasks: Task[];
}

export interface ProjectFormProps {
  onAddProject: (project: ProjectDetails) => void;
  onExit: () => void;
  currentUser: User;
}

const PROJECT_DIRECTORS = [
  'Harmeet Singh Issar',
  'Bharti Chhabra',
  'Dinesh Gupta',
  'Nivedita Sehrawat',
  'Ajay Sharma',
  'Prachi Laud',
  'Sunil Gussain',
];

const formatDate = (dateStr: string | null): string => {
  if (!dateStr) {
    return '';
  }

  const date = new Date(dateStr);
  return Number.isNaN(date.getTime()) ? '' : date.toLocaleDateString('en-US');
};

const ProjectForm: React.FC<ProjectFormProps> = ({ onAddProject, onExit, currentUser }) => {
  const [title, setTitle] = useState('');
  const [status, setStatus] = useState(Status.Pending);
  const [day, setDay] = useState('');
  const [projectDate, setProjectDate] = useState('');
  const [seniors, setSeniors] = useState<string[]>([]);
  const [projectDirectorsSelected, setProjectDirectorsSelected] = useState<string[]>([]);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [readOnly, setReadOnly] = useState(false);

  useEffect(() => {
    const now = new Date();
    const dayString = new Intl.DateTimeFormat('en-US', { weekday: 'long' }).format(now);
    setDay(dayString);
    setProjectDate(now.toISOString().split('T')[0] ?? '');

    if (currentUser.role === Role.DIRECTOR && currentUser.name) {
      setProjectDirectorsSelected([currentUser.name]);
    }
  }, [currentUser]);

  const resetForm = () => {
    setTitle('');
    setStatus(Status.Pending);
    setProjectDirectorsSelected(currentUser.role === Role.DIRECTOR && currentUser.name ? [currentUser.name] : []);
    setSeniors([]);
    setStartDate('');
    setEndDate('');
    setReadOnly(false);
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (readOnly) {
      return;
    }

    const newProject: ProjectDetails = {
      id: getUuid(),
      title: title.trim(),
      status,
      projectDate,
      day,
      projectDirector: [...projectDirectorsSelected],
      seniors,
      startDate,
      endDate,
      createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      tasks: [],
    };

    CreateProject(newProject)
      .then(result => {
        onAddProject(result);
        console.log("Project created: " + JSON.stringify(newProject));
        console.log("Project created: " + result.status);
      })
      .catch(error => {
        console.error('Failed to create project:', error);
        alert('Error saving project.');
      })
      .finally(() => {
        resetForm();
      });
  };

  const handleStatusChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setStatus(Status[event.target.value]);
  };

  const handleDirectorSelect = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const value = event.target.value.trim();
    if (value && !projectDirectorsSelected.includes(value)) {
      setProjectDirectorsSelected((prev) => [...prev, value]);
    }
  };

  const removeDirector = (director: string) => {
    setProjectDirectorsSelected((prev) => prev.filter((item) => item !== director));
  };

  const handleExit = () => {
    if (readOnly) {
      setReadOnly(false);
    } else {
      onExit();
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginTop: '20px' }}>
      <input
        type="text"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        placeholder="Project title"
        required
        disabled={readOnly}
        style={{ display: 'block', width: '100%', padding: '8px', marginBottom: '10px' }}
      />

      <select value={status} onChange={handleStatusChange} disabled={readOnly}>
        <option value="Pending">Pending</option>
        <option value="In Progress">In Progress</option>
        <option value="Completed">Completed</option>
      </select>

      <div style={{ marginTop: '10px' }}>
        <label>
          <strong>Day:</strong> {day} | <strong>Date:</strong> {projectDate}
        </label>
      </div>

      <div style={{ marginTop: '10px' }}>
        <label>Start Date:</label>
        <br />
        <input
          type="date"
          value={startDate}
          onChange={(event) => setStartDate(event.target.value)}
          required
          disabled={readOnly}
        />
        {startDate && (
          <div style={{ marginTop: '4px', color: '#0f172a' }}>
            dY"+ <strong>Start Date:</strong> {formatDate(startDate)}
          </div>
        )}
      </div>

      <div style={{ marginTop: '10px' }}>
        <label>End Date:</label>
        <br />
        <input
          type="date"
          value={endDate}
          onChange={(event) => setEndDate(event.target.value)}
          required
          disabled={readOnly}
          min={startDate}
        />
        {endDate && (
          <div style={{ marginTop: '4px', color: '#0f172a' }}>
            dY"+ <strong>End Date:</strong> {formatDate(endDate)}
          </div>
        )}
      </div>

      <div style={{ marginTop: '10px' }}>
        <label>Project Director:</label>
        <br />
        <select onChange={handleDirectorSelect} disabled={readOnly}>
          <option value="">Select Director</option>
          {PROJECT_DIRECTORS.map((director) => (
            <option key={director} value={director}>
              {director}
            </option>
          ))}
        </select>

        <ul style={{ listStyle: 'none', padding: 0 }}>
          {projectDirectorsSelected.map((director) => (
            <li key={director}>
              {director}
              {!readOnly && (
                <button
                  type="button"
                  onClick={() => removeDirector(director)}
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
        <button type="submit" disabled={readOnly}>
          Add Project
        </button>
        <button
          type="button"
          onClick={() => setReadOnly(true)}
          style={{ backgroundColor: '#f59e0b', color: 'white' }}
        >
          dY"~ Read
        </button>
        <button
          type="button"
          onClick={handleExit}
          style={{ backgroundColor: '#dc2626', color: 'white' }}
        >
          ??O Exit
        </button>
      </div>
    </form>
  );
};

export default ProjectForm;
