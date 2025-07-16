import React, { useEffect, useState } from 'react';
import './EmployeeBox.css';

const EmployeeBox = ({ workspaces, setWorkspaces, notifyAdmin }) => {
  const [projectData, setProjectData] = useState([]);

  useEffect(() => {
    const projects = [];

    workspaces.forEach((workspace, wsIdx) => {
      workspace.projects.forEach((project, prjIdx) => {
        const projectEntry = {
          workspaceIndex: wsIdx,
          projectIndex: prjIdx,
          workspace: workspace.name,
          project: project.title,
          projectDate: project.projectDate || 'N/A',
          day: project.day || 'N/A',
          projectDirector: project.projectDirector,
          hoursWorked: project.hoursWorked || 'N/A',
          persons: []
        };

        const allPersons = [
          ...(project.employees || []),
          ...(project.seniors || []),
          ...(project.projectDirector ? [project.projectDirector] : [])
        ];

        allPersons.forEach((person) => {
          const personTasks = project.tasks.filter(task =>
            Array.isArray(task.assignedTo) && task.assignedTo.includes(person)
          );

          if (personTasks.length > 0) {
            projectEntry.persons.push({
              name: person,
              tasks: personTasks
            });
          }
        });

        if (projectEntry.persons.length > 0) {
          projects.push(projectEntry);
        }
      });
    });

    setProjectData(projects);
  }, [workspaces]);

  const handleConfirm = (personName, taskTitle, wsIdx, prjIdx, taskTitleExact, isDone) => {
    const updated = [...workspaces];

    const task = updated[wsIdx].projects[prjIdx].tasks.find(
      t => t.title === taskTitleExact && Array.isArray(t.assignedTo) && t.assignedTo.includes(personName)
    );

    if (task) {
      if (!task.statusPerPerson) {
        task.statusPerPerson = {};
      }

      task.statusPerPerson[personName] = isDone ? 'Completed' : 'Not Completed';

      // Mark task as Completed if all persons marked done
      const assigned = task.assignedTo || [];
      const allDone = assigned.every(name => task.statusPerPerson[name] === 'Completed');

      if (allDone) {
        task.status = 'Completed';
      }

      // Mark project as Completed if all tasks done
      const allTasks = updated[wsIdx].projects[prjIdx].tasks;
      const allTasksDone = allTasks.length > 0 && allTasks.every(t => t.status === 'Completed');

      if (allTasksDone) {
        updated[wsIdx].projects[prjIdx].status = 'Completed';
      }

      setWorkspaces(updated);

      const msg = `${personName} marked task "${taskTitle}" as ${isDone ? '✅ Completed' : '❌ Not Completed'} in project "${updated[wsIdx].projects[prjIdx].title}"`;
      notifyAdmin(msg);
    }
  };

  return (
    <div className="employee-task-box">
      <h2>📋 My Assigned Tasks</h2>

      {projectData.length === 0 ? (
        <p>No tasks assigned yet.</p>
      ) : (
        projectData.map((proj, pIdx) => (
          <div key={pIdx} className="project-card">
            <h3 className="project-name-heading">📁 {proj.project}</h3>
            <p><strong>Project Name:</strong> {proj.workspace}</p>
            <p><strong>Project Director:</strong> {proj.projectDirector}</p>
            <p><strong>Day:</strong> {proj.day} | <strong>Date:</strong> {proj.projectDate}</p>
            <p><strong>Worked Hours:</strong> {proj.hoursWorked}</p>

            {proj.persons.map((person, eIdx) => (
              <div key={eIdx} className="employee-block">
                <h4>👤 {person.name}</h4>

                <table className="task-table">
                  <thead>
                    <tr>
                      <th>Task</th>
                      <th>Description</th>
                      <th>Due Date</th>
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
                          <td>{task.dueDate || 'N/A'}</td>
                          <td>{personalStatus}</td>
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
                              style={{ opacity: isCompleted ? 0.6 : 1 }}
                            >
                              {isCompleted ? '✔ Completed' : '✔ Done'}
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
                              style={{ opacity: isCompleted ? 0.4 : 1 }}
                            >
                              ✘ Not Done
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            ))}
          </div>
        ))
      )}
    </div>
  );
};

export default EmployeeBox;
