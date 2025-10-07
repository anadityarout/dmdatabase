// @ts-nocheck
import React, { useEffect, useState } from 'react';
import './EmployeeBox.css';

const EmployeeBox = ({ workspaces, setWorkspaces, notifyAdmin, currentUser }) => {
  const [projectData, setProjectData] = useState([]);
  const [countdowns, setCountdowns] = useState({});

  useEffect(() => {
    const username = currentUser?.name?.toLowerCase();
    const isEmployee = currentUser?.role === 'employee';
    const isDirector = currentUser?.role === 'director';
    const projects = [];
    const newCountdowns = {};

    workspaces.forEach((workspace, wsIdx) => {
      workspace.projects.forEach((project, prjIdx) => {
        const projectDirectors = Array.isArray(project.projectDirector)
          ? project.projectDirector
          : [project.projectDirector];

        const isAssignedToAnyTask = project.tasks?.some(task =>
          Array.isArray(task.assignedTo) &&
          task.assignedTo.some(assignee => assignee?.toLowerCase() === username)
        );

        if ((isEmployee && isAssignedToAnyTask) || isDirector) {
          const personsToShow = isEmployee
            ? [{
                name: currentUser.name,
                tasks: project.tasks.filter(task =>
                  Array.isArray(task.assignedTo) &&
                  task.assignedTo.some(assignee => assignee?.toLowerCase() === username)
                )
              }]
            : (() => {
                const peopleSet = new Set();
                project.tasks.forEach(task => {
                  task.assignedTo?.forEach(assignee => peopleSet.add(assignee));
                });
                return Array.from(peopleSet).map(name => ({
                  name,
                  tasks: project.tasks.filter(task =>
                    Array.isArray(task.assignedTo) && task.assignedTo.includes(name)
                  )
                }));
              })();

          const allAssigned = new Set();
          project.tasks.forEach(task => {
            if (Array.isArray(task.assignedTo)) {
              task.assignedTo.forEach(emp => emp && allAssigned.add(emp));
            }
          });

          personsToShow.forEach(person => {
            const employeeName = person.name;
            const tasksForPerson = person.tasks.filter(
              t => Array.isArray(t.assignedTo) && t.assignedTo.includes(employeeName)
            );
            const maxHours = Math.max(
              1,
              ...tasksForPerson.map(t => parseFloat(t.hoursWorked) || 0)
            );
            const start = new Date(`${project.projectDate} ${project.createdAt}`);
            const end = new Date(start.getTime() + maxHours * 60 * 60 * 1000);

            const taskKey = `${wsIdx}-${prjIdx}-${employeeName}`;
            newCountdowns[taskKey] = { endTime: end, startTime: start };
          });

          const start = new Date(`${project.projectDate} ${project.createdAt}`);
          const maxHours = Math.max(...project.tasks.map(t => parseFloat(t.hoursWorked) || 0));
          const end = new Date(start.getTime() + maxHours * 60 * 60 * 1000);

          projects.push({
            workspaceIndex: wsIdx,
            projectIndex: prjIdx,
            workspace: workspace.name,
            project: project.title,
            projectDate: project.projectDate || 'N/A',
            day: project.day || 'N/A',
            startDate: project.startDate || null,
            endDate: project.endDate || null,
            startTime: start,
            endTime: end,
            projectDirector: projectDirectors,
            persons: personsToShow,
            allAssignedEmployees: Array.from(allAssigned),
            rawTasks: project.tasks
          });
        }
      });
    });

    setProjectData(projects);
    setCountdowns(newCountdowns);
  }, [workspaces, currentUser]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCountdowns(prev => ({ ...prev }));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const getCountdown = (key, personName, tasks) => {
    const entry = countdowns[key];
    if (!entry) return null;

    const now = new Date();
    const { startTime, endTime } = entry;
    const totalMs = endTime - startTime;
    const remainingMs = endTime - now;

    const isAllDone = tasks.every(
      task => task.statusPerPerson?.[personName] === 'Completed'
    );

    if (remainingMs <= 0 || isAllDone) return null;

    const percent = Math.max(0, Math.min(100, (remainingMs / totalMs) * 100));
    const hrs = Math.floor(remainingMs / (1000 * 60 * 60));
    const mins = Math.floor((remainingMs % (1000 * 60 * 60)) / (1000 * 60));
    const secs = Math.floor((remainingMs % (1000 * 60)) / 1000);

    return (
      <div className="countdown-section">
        <div className="progress-container">
          <div className="progress-bar" style={{ width: `${percent}%` }}></div>
        </div>
        <p>{Math.floor(percent)}% Left ({hrs}h {mins}m {secs}s left)</p>
      </div>
    );
  };

  const formatTime = (date) => {
    if (!date) return 'N/A';
    return new Date(date).toLocaleDateString('en-US');
  };

  const handleConfirm = (personName, taskTitle, wsIdx, prjIdx, taskTitleExact, isDone) => {
    const updated = [...workspaces];
    const task = updated[wsIdx].projects[prjIdx].tasks.find(
      t =>
        t.title === taskTitleExact &&
        Array.isArray(t.assignedTo) &&
        t.assignedTo.some(
          assignee => assignee?.toLowerCase() === personName.toLowerCase()
        )
    );

    if (task) {
      if (!task.statusPerPerson) task.statusPerPerson = {};
      task.statusPerPerson[personName] = isDone ? 'Completed' : 'Not Completed';

      const assigned = task.assignedTo || [];

      const allCompleted = assigned.length > 0 &&
        assigned.every(emp => task.statusPerPerson?.[emp] === 'Completed');

      const anyCompleted = assigned.some(emp => task.statusPerPerson?.[emp] === 'Completed');

      if (allCompleted) {
        task.status = 'Completed';
      } else if (anyCompleted) {
        task.status = 'In Progress';
      } else {
        task.status = 'Pending';
      }

      const allTasks = updated[wsIdx].projects[prjIdx].tasks;
      const projectComplete = allTasks.every(task => {
        const taskAssigned = task.assignedTo || [];
        return taskAssigned.length > 0 &&
          taskAssigned.every(emp => task.statusPerPerson?.[emp] === 'Completed');
      });

      updated[wsIdx].projects[prjIdx].status = projectComplete ? 'Completed' : 'Not Completed';

      setWorkspaces(updated);

      const msg = `<strong>${personName} marked task as âœ… Task Completed in project "${updated[wsIdx].projects[prjIdx].title}"</strong>`;
      notifyAdmin(msg);
    }
  };

  return (
    <div className="employee-task-box">
      <h2>ðŸ“‹ Tasks</h2>

      {projectData.length === 0 ? (
        <p>No tasks assigned yet.</p>
      ) : (
        projectData.map((proj, pIdx) => {
          const isProjectCompleted = proj.rawTasks.every(task => {
            const assignees = task.assignedTo || [];
            return assignees.length > 0 &&
              assignees.every(emp => task.statusPerPerson?.[emp] === 'Completed');
          });

          return (
            <div key={pIdx} className="project-card">
              <p><strong>Project Name:</strong> {proj.workspace}</p>
              <p><strong>Project Director:</strong> {proj.projectDirector.join(', ')}</p>
              <p><strong>Day:</strong> {proj.day} | <strong>Date:</strong> {proj.projectDate}</p>

              {proj.startDate && proj.endDate && (
                <p style={{ marginBottom: '10px', color: '#0f172a', fontWeight: 'bold' }}>
                  Start Date: {formatTime(proj.startDate)} &nbsp;&nbsp;&nbsp; ðŸ“† End Date: {formatTime(proj.endDate)}
                </p>
              )}

              {proj.allAssignedEmployees.length > 0 && (
                <p><strong>Assigned Employees:</strong> {proj.allAssignedEmployees.join(', ')}</p>
              )}

              {proj.persons.map((person, eIdx) => {
                const countdownKey = `${proj.workspaceIndex}-${proj.projectIndex}-${person.name}`;
                return (
                  <div key={eIdx} className="employee-block">
                    <h4>ðŸ‘¤ {person.name}</h4>
                    {getCountdown(countdownKey, person.name, person.tasks)}

                    <table className="task-table">
                      <thead>
                        <tr>
                          <th>Task</th>
                          <th>Description</th>
                          <th>Department</th>
                          <th>Due Date</th>
                          <th>Hours Worked</th> {/* âœ… NEW COLUMN */}
                          <th>Status</th>
                          <th>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {person.tasks.map((task, tIdx) => {
                          const personalStatus = task.statusPerPerson?.[person.name] || 'Not Completed';
                          const isCompleted = personalStatus === 'Completed';

                          return (
                            <tr key={tIdx} className={isCompleted ? 'completed-task-row' : ''}>
                              <td>{task.title}</td>
                              <td>{task.description || 'N/A'}</td>
                              <td>{task.department || 'N/A'}</td>
                              <td>{task.dueDate || 'N/A'}</td>
                               <td>{task.hoursWorked || '0'} hrs</td> {/* âœ… NEW CELL */}
                              <td>{task.status}</td>
                              <td>
                                <button
                                  className="btn-confirm"
                                  onClick={() =>
                                    handleConfirm(
                                      person.name,
                                      task.title,
                                      proj.workspaceIndex,
                                      proj.projectIndex,
                                      task.title,
                                      true
                                    )
                                  }
                                  disabled={isCompleted}
                                >
                                  {isCompleted ? 'âœ” Completed' : 'âœ” Done'}
                                </button>
                                <button
                                  className="btn-decline"
                                  onClick={() =>
                                    handleConfirm(
                                      person.name,
                                      task.title,
                                      proj.workspaceIndex,
                                      proj.projectIndex,
                                      task.title,
                                      false
                                    )
                                  }
                                  disabled={isCompleted}
                                >
                                  âœ˜ Not Done
                                </button>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                );
              })}

              {isProjectCompleted && (
                <div className="project-completed-banner">
                  âœ… Task is Completed!
                </div>
              )}
            </div>
          );
        })
      )}
    </div>
  );
};

export default EmployeeBox;

