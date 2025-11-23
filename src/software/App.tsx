// @ts-nocheck
import React, { useState, useEffect } from 'react';
import Sidebar from "./Sidebar";
import Dashboard from "./Dashboard";
import ProjectsView from './pages/ProjectsView';
import DebugView from './pages/DebugView';
import TaskList from "./TaskList";
import EmployeeList, { Role, User } from "./EmployeesList";
import NotificationBar from "./NotificationsBar";
import AdminPanel from "./AdminPanel";
import AdminPanel2 from "./AdminPanel2";
import EmployeeTaskBox from "./EmployeeTaskBox";
import EmployeeBox from "./EmployeeBox";
import NoticeBoard from "./NoticeBoard";
import Achieved from "./Acheived";
import LoginSignup from "./LoginSignup";
import { ProjectDetails } from './ProjectForm';
import { GetAllProjects, ProjectDetailsPayload } from '../network/Projects';

export const Status = {
  Created: "CREATED",
  Planned: "PLANNED",
  Started: "STARTED",
  Completed: "COMPLETED",
  Archived: "ARCHIVED"
} as const

export interface Task {
  title: string;
  description: string;
  status: Status;
  dueDate: number;
  hoursWorked: number;
  assignedTo: string[];
  statusPerEmployee: Record<string, Status>;
}

export interface Notification {
  id: number;
  message: string;
}

export type ActiveSection =
  | "dashboard"
  | "workspace"
  | "tasks"
  | "members"
  | "achieved"
  | "settings"
  | "admin"
  | "admin2"
  | "mytasks"
  | "employeebox"
  | "noticeboard"
  | "debug";

/** ========= Small LS Helpers ========= */
function getLS<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function setLS<T>(key: string, value: T): void {
  localStorage.setItem(key, JSON.stringify(value));
}

/** ========= Component ========= */
function App(): JSX.Element {
  const [activeSection, setActiveSection] = useState<ActiveSection>("dashboard");
  const [projects, setProjects] = useState<ProjectDetails[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [currentUser, setCurrentUser] = useState<User>(null);
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    GetAllProjects(false)
      .then((projects: ProjectDetailsPayload[]) => {
        setProjects(projects.map(payload => JSON.parse(payload.metadata)));
      })
      .catch(error => {
        console.log("Error fetching projects: " + error)
      });

    const savedUser = getLS<User | null>("rememberedUser", null);
    const savedUsers = getLS<User[]>("users", []);
    const savedWorkspace = getLS<ProjectDetails[]>("workspaceData", []);
    const savedNotifications = getLS<Notification[]>("notifications", []);

    if (savedUser) setCurrentUser(savedUser);
    if (savedUsers.length) setUsers(savedUsers);
    if (savedWorkspace.length) setProjects(savedWorkspace);
    if (savedNotifications.length) setNotifications(savedNotifications);
  }, []);

  useEffect(() => {
    setLS("workspaceData", projects);
  }, [projects]);

  useEffect(() => {
    setLS("notifications", notifications);
  }, [notifications]);

  useEffect(() => {
    setLS("rememberedUser", currentUser);
  }, [currentUser]);

  useEffect(() => {
    setLS("users", users);
  }, [users]);

  const handleLogin = (user: User): void => {
    setCurrentUser(user);
    setLS("rememberedUser", user);

    const existingUsers = getLS<User[]>("users", []);
    const exists = existingUsers.find(
      (u) => u.userId === user.userId && u.role === user.role
    );

    if (!exists) {
      const updated = [...existingUsers, user];
      setLS("users", updated);
      setUsers(updated);
    } else {
      setUsers(existingUsers);
    }
  };

  /** Adds a workspace; caller may provide any extra props */
  const addWorkspace = (workspace: Omit<ProjectDetails, "projects"> & Partial<ProjectDetails>): void => {
    setProjects((prev) => [...prev, { ...workspace, projects: [] } as ProjectDetails]);
  };

  /** Adds a project shell to a workspace (tasks array ensured) */
  const addProjectToWorkspace = (index: number, project: Omit<ProjectDetails, "tasks"> & Partial<ProjectDetails>): void => {
    setProjects((prev) => {
      const updated = [...prev];
      const base: ProjectDetails = { tasks: [], ...project };
      updated.push(base);
      return updated;
    });

    // Note from your comment: employee notifications removed
  };

  /** Adds a task to a project; also initializes per-employee statuses */
  const addTaskToProject = (workspaceIndex: number, projectIndex: number, task: Task): void => {
    const taskWithStatuses: Task = {
      ...task,
      statusPerEmployee: (task.assignedTo || []).reduce<Record<string, Status>>((acc, emp) => {
        acc[emp] = task.status;
        return acc;
      }, {})
    };

    setProjects((prev) => {
      const updated = [...prev];
      updated[workspaceIndex].tasks.push(taskWithStatuses);
      return updated;
    });
  };

  const renderSection = (): React.ReactNode => {
    if (!currentUser) return <LoginSignup onLogin={handleLogin} />;

    const role = currentUser.role;
    const allowedForEmployee: ActiveSection[] = ['employeebox', 'noticeboard', 'settings'];

    if (role === Role.EMPLOYEE && !allowedForEmployee.includes(activeSection)) {
      return (
        <div style={{ padding: "40px", color: "#d00" }}>
          <h2>🚫 Access Denied</h2>
          <p>You are not authorized to view this section.</p>
        </div>
      );
    }

    switch (activeSection) {
      case "dashboard":
        return <Dashboard allProjects={projects} />;
      case "workspace":
        return (
          <ProjectsView
            projects={projects}
            addWorkspace={addWorkspace}
            addProject={addProjectToWorkspace}
            addTask={addTaskToProject}
            setWorkspaces={setProjects}
          />
        );
      case "tasks":
        return <TaskList />;
      case "members":
        return (
          <EmployeeList
            notifyAdmin={(msg: string) =>
              setNotifications((prev) => [
                ...prev,
                { id: Date.now() + Math.random(), message: msg },
              ])
            }
          />
        );
      case "achieved":
        return <Achieved workspaces={projects} />;
      case "settings":
        return (
          <div>
            <h2>Settings</h2>
            <p>Coming soon...</p>
          </div>
        );
      case "admin":
        return <AdminPanel workspaces={projects} />;
      case "admin2":
        return <AdminPanel2 />;
      case "mytasks":
        return (
          <EmployeeTaskBox
            employeeName={currentUser.name}
            workspaces={projects}
            notifyAdmin={(msg: string) =>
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
            workspaces={projects}
            setWorkspaces={setProjects}
            notifyAdmin={(msg: string) =>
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
          />
        );
      case "debug":
        return <DebugView />;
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
    <div className="app" style={{ display: "flex", width: "100%", height: "100%" }}>
      <Sidebar setActive={setActiveSection} role={currentUser.role} />
      <div className="main-content" style={{ flex: 1, padding: "20px", background: "#f9fafb" }}>
        <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px" }}>
          <button
            onClick={() => setActiveSection("debug")}
            style={{
              backgroundColor: "#2563eb",
              color: "#fff",
              padding: "8px 12px",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
            }}
          >
            Debug View
          </button>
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
          onRemoveNotification={(id: number) =>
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
