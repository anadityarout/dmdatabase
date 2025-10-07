declare module '../../api/api' {
  export interface ApiProjectPayload {
    title: string;
    status: string;
    projectDate: string;
    day: string;
    projectDirector: string[];
    seniors: string[];
    startDate: string;
    endDate: string;
    createdAt: string;
    tasks: unknown[];
    [key: string]: unknown;
  }

  export interface ApiTaskPayload {
    title: string;
    description?: string;
    status: string;
    dueDate?: string;
    hoursWorked?: number | string;
    assignedTo?: string[];
    department?: string;
    projectId?: string;
    createdAt?: string;
    [key: string]: unknown;
  }

  export interface ApiUser {
    _id?: string;
    name?: string;
    email?: string;
    role?: string;
    userId?: string;
    [key: string]: unknown;
  }

  export interface ApiResponse {
    message?: string;
    error?: string;
    token?: string;
    user?: ApiUser;
    [key: string]: unknown;
  }

  export function createProject(payload: ApiProjectPayload): Promise<ApiProjectPayload>;
  export function createTask(payload: ApiTaskPayload): Promise<ApiTaskPayload>;
  export function loginUser(payload: { userId: string; password: string }): Promise<ApiResponse>;
  export function signupUser(payload: { name: string; email: string; userId: string; password: string; role: string }): Promise<ApiResponse>;
  export function getEmployees(): Promise<ApiUser[]>;
  export function deleteEmployee(userId: string): Promise<ApiResponse>;
  export function updateUserRole(userId: string, role: string): Promise<ApiResponse>;
}
