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

      // ✅ If ALL assigned persons marked complete, then mark task as completed
      const assigned = task.assignedTo || [];
      const allDone = assigned.every(name => task.statusPerPerson[name] === 'Completed');

      if (allDone) {
        task.status = 'Completed';
      }

      // ✅ If all tasks in project are completed, mark project completed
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
      <h2>👥 Project Assignments</h2>
      {projectData.length === 0 ? (
        <p>No persons assigned to tasks yet.</p>
      ) : (
        projectData.map((proj, pIdx) => (
          <div key={pIdx} className="project-card">
            <h3>📁 {proj.project}</h3>
            <p><strong>Project Name:</strong> {proj.workspace}</p>
            <p><strong>Project Director:</strong> {proj.projectDirector}</p>
            <p><strong>Worked Hours:</strong> {proj.hoursWorked}</p>

            {proj.persons.map((person, eIdx) => (
              <div key={eIdx} className="employee-block">
                <h4>👤 {person.name}</h4>

                {person.tasks.map((task, tIdx) => {
                  const personalStatus = task.statusPerPerson?.[person.name] || 'Not Completed';
                  return (
                    <div key={tIdx} className="task-card">
                      <h5>📝 {task.title}</h5>
                      <p><strong>Status:</strong> {personalStatus}</p>
                      <p><strong>Due:</strong> {task.dueDate || 'N/A'}</p>
                      <p><strong>Description:</strong> {task.description || 'N/A'}</p>

                      <div className="actions">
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
                          disabled={personalStatus === 'Completed'}
                        >
                          ✔ Mark as Done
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
                        >
                          ✘ Not Done
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        ))
      )}
    </div>
  );
};

export default EmployeeBox;
