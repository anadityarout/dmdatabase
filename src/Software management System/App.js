import React, { useState, useEffect } from 'react';
import Sidebar from "./components/Sidebar/Sidebar";
import Dashboard from "./components/Dashboard/Dashboard";
import Workspace from "./components/Workspace/Workspace";
import TaskList from "./components/Tasks/TaskList";
import EmployeeList from "./components/Employees/EmployeesList";
import NotificationBar from "./components/Notifications/NotificationsBar";
import AdminPanel from "./components/admin/AdminPanel";
import AdminPanel2 from "./components/admin/AdminPanel2";
import EmployeeTaskBox from "./components/Employees/EmployeeTaskBox";
import EmployeeBox from "./components/Employees/EmployeeBox";
import NoticeBoard from "./components/NoticeBoard/NoticeBoard";
import Achieved from "./components/Acheived/Acheived";
import LoginSignup from "./components/Auth/LoginSignup";

function App() {
  const [activeSection, setActiveSection] = useState("dashboard");
  const [workspaces, setWorkspaces] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const savedUser = localStorage.getItem("rememberedUser");
    const savedUsers = localStorage.getItem("users");
    const savedWorkspace = localStorage.getItem("workspaceData");
    const savedNotifications = localStorage.getItem("notifications");

    if (savedUser) setCurrentUser(JSON.parse(savedUser));
    if (savedUsers) setUsers(JSON.parse(savedUsers));
    if (savedWorkspace) setWorkspaces(JSON.parse(savedWorkspace));
    if (savedNotifications) setNotifications(JSON.parse(savedNotifications));

    window.setActive = setActiveSection;
  }, []);

  useEffect(() => {
    localStorage.setItem("workspaceData", JSON.stringify(workspaces));
  }, [workspaces]);

  useEffect(() => {
    localStorage.setItem("notifications", JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem("rememberedUser", JSON.stringify(currentUser));
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem("users", JSON.stringify(users));
  }, [users]);

  const handleLogin = (user) => {
    setCurrentUser(user);
    localStorage.setItem("rememberedUser", JSON.stringify(user));

    const existingUsers = JSON.parse(localStorage.getItem("users")) || [];
    const exists = existingUsers.find(
      (u) => u.userId === user.userId && u.role === user.role
    );

    if (!exists) {
      const updated = [...existingUsers, user];
      localStorage.setItem("users", JSON.stringify(updated));
      setUsers(updated);
    } else {
      setUsers(existingUsers);
    }
  };

  const addWorkspace = (workspace) => {
    setWorkspaces([...workspaces, { ...workspace, projects: [] }]);
  };

  const addProjectToWorkspace = (index, project) => {
    const updated = [...workspaces];
    updated[index].projects.push({ ...project, tasks: [] });
    setWorkspaces(updated);

    // Removed employee notifications: employee assignment is now handled in TaskForm
  };

  const addTaskToProject = (workspaceIndex, projectIndex, task) => {
    task.statusPerEmployee = {};
    task.assignedTo.forEach((emp) => {
      task.statusPerEmployee[emp] = task.status;
    });

    const updated = [...workspaces];
    updated[workspaceIndex].projects[projectIndex].tasks.push(task);
    setWorkspaces(updated);
  };

  const renderSection = () => {
    if (!currentUser) return <LoginSignup onLogin={handleLogin} />;

    const role = currentUser.role;
    const allowedForEmployee = ['employeebox', 'noticeboard', 'settings'];

    if (role === 'employee' && !allowedForEmployee.includes(activeSection)) {
      return (
        <div style={{ padding: "40px", color: "#d00" }}>
          <h2>🚫 Access Denied</h2>
          <p>You are not authorized to view this section.</p>
        </div>
      );
    }

    switch (activeSection) {
      case "dashboard":
        return <Dashboard workspaces={workspaces} />;
      case "workspace":
        return (
          <Workspace
            workspaces={workspaces}
            addWorkspace={addWorkspace}
            addProject={addProjectToWorkspace}
            addTask={addTaskToProject}
            setWorkspaces={setWorkspaces}
          />
        );
      case "tasks":
        return <TaskList />;
      case "members":
        return (
          <EmployeeList
            notifyAdmin={(msg) =>
              setNotifications((prev) => [
                ...prev,
                { id: Date.now() + Math.random(), message: msg },
              ])
            }
          />
        );
      case "achieved":
        return <Achieved workspaces={workspaces} />;
      case "settings":
        return (
          <div>
            <h2>⚙️ Settings</h2>
            <p>Coming soon...</p>
          </div>
        );
      case "admin":
        return <AdminPanel workspaces={workspaces} />;
      case "admin2":
        return <AdminPanel2 />;
      case "mytasks":
        return (
          <EmployeeTaskBox
            employeeName={currentUser.name}
            workspaces={workspaces}
            notifyAdmin={(msg) =>
              setNotifications((prev) => [
                ...prev,
                { id: Date.now() + Math.random(), message: msg },
              ])
            }
          />
        );
      case "employeebox":
        return (
          <EmployeeBox
            workspaces={workspaces}
            setWorkspaces={setWorkspaces}
            notifyAdmin={(msg) =>
              setNotifications((prev) => [
                ...prev,
                { id: Date.now() + Math.random(), message: msg },
              ])
            }
            currentUser={currentUser}
          />
        );
      case "noticeboard":
        return (
          <NoticeBoard
            currentUserRole={currentUser.role}
            currentUserName={currentUser.name}
            workspaces={workspaces}
          />
        );
      default:
        return (
          <div>
            <h2>Welcome</h2>
            <p>Select an option from the sidebar.</p>
          </div>
        );
    }
  };

  if (!currentUser) {
    return <LoginSignup onLogin={handleLogin} />;
  }

  return (
    <div className="app" style={{ display: "flex", minHeight: "100vh" }}>
      <Sidebar setActive={setActiveSection} role={currentUser.role} />
      <div className="main-content" style={{ flex: 1, padding: "20px", background: "#f9fafb" }}>
        <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px" }}>
          <button
            onClick={() => {
              localStorage.removeItem("rememberedUser");
              setCurrentUser(null);
            }}
            style={{
              backgroundColor: "#f81909f5",
              color: "#fff",
              padding: "8px 12px",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
            }}
          >
            Logout
          </button>
        </div>

        <NotificationBar
          notifications={notifications}
          onRemoveNotification={(id) =>
            setNotifications((prev) => prev.filter((n) => n.id !== id))
          }
        />

        <div
          style={{
            background: "#fff",
            marginTop: "10px",
            borderRadius: "10px",
            padding: "20px",
            boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
          }}
        >
          {renderSection()}
        </div>
      </div>
    </div>
  );
}

export default App;
