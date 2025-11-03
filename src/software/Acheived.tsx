// @ts-nocheck
import "./Acheived.css";

const Achieved = ({ workspaces }) => {
  const achievedProjects = [];

  workspaces.forEach((workspace) => {
    workspace.projects.forEach((project) => {
      const allTasksCompleted =
        project.tasks &&
        project.tasks.length > 0 &&
        project.tasks.every(task => task.status === 'Completed');

      if (project.status === 'Completed' && allTasksCompleted) {
        const start = new Date(`${project.projectDate} ${project.createdAt}`);
        const maxHours = Math.max(...(project.tasks || []).map(t => parseFloat(t.hoursWorked) || 0));
        const calculatedEnd = new Date(start.getTime() + maxHours * 60 * 60 * 1000);

        achievedProjects.push({
          ...project,
          workspaceName: workspace.name,
          projectDirector: Array.isArray(project.projectDirector)
            ? project.projectDirector
            : [project.projectDirector],
          fallbackEndDate: calculatedEnd.toISOString().split('T')[0],
        });
      }
    });
  });

  const formatDate = (dateStr) => {
    const d = new Date(dateStr);
    return isNaN(d.getTime()) ? null : d.toISOString().split('T')[0];
  };

  return (
    <div className="achieved-projects">
      <h2>Completed Projects</h2>

      {achievedProjects.length === 0 ? (
        <p>No completed projects yet.</p>
      ) : (
        <div className="achieved-grid">
          {achievedProjects.map((proj, index) => {
            const startDate = formatDate(proj.projectDate) || 'N/A';
            const endDate = formatDate(proj.dueDate) || proj.fallbackEndDate || 'N/A';

            const uniqueDepartments = [
              // ...new Set((proj.tasks || []).map(t => t.department || 'N/A'))
            ];

            const uniqueEmployees = [
              // ...new Set(
              //   (proj.tasks || []).flatMap(t => Array.isArray(t.assignedTo) ? t.assignedTo : [])
              // )
            ];

            return (
              <div key={index} className="achieved-card">
                <p><strong>Project Name:</strong> {proj.workspaceName}</p>
                <p><strong>Status:</strong> âœ… {proj.status}</p>

                <p>
                  <strong>Date:</strong> ðŸ“† Start: {startDate} &nbsp;&nbsp; ðŸ“† End: {endDate}
                </p>

                <p><strong>Day:</strong> {proj.day}</p>
                <p><strong>Time:</strong> {proj.createdAt}</p>

                <p><strong>Departments:</strong> {uniqueDepartments.join(', ')}</p>

                <p><strong>Assigned Employees:</strong> {uniqueEmployees.join(', ') || 'N/A'}</p>

                <p>
                  <strong>Project Director:</strong>{' '}
                  {proj.projectDirector?.join(' , ') || 'N/A'}
                </p>

                <p><strong>Total Tasks:</strong> {proj.tasks?.length}</p>
                <p><strong>Task Completion:</strong> âœ… All Tasks Completed</p>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Achieved;

