// @ts-nocheck
import React, { useState } from 'react';
import TaskForm from './TaskForm';

const TaskList = () => {
  const [tasks, setTasks] = useState([]);

  const addTask = (task) => {
    setTasks([...tasks, task]);
  };

  return (
    <div>
      <h2>Test Project: Tasks</h2>
      <TaskForm onAddTask={addTask} />

      {tasks.length > 0 && (
        <div style={{ marginTop: '20px' }}>
          <h4>Task List:</h4>
          {tasks.map((task, i) => (
            <div key={i} style={{ border: '1px solid #ccc', padding: '10px', marginBottom: '10px' }}>
              <strong>{task.title}</strong> - {task.status}
              <p>{task.description}</p>
              <small>Due: {task.dueDate}</small>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TaskList;

