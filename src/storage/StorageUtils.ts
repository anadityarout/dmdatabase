export const StorageKeys = {
  token: 'token',
  userId: 'userId',
  users: 'users',
  tasks: 'tasks',
  projects: 'projects',
  fixtures: 'fixtures',
  controlSchedules: 'controlSchedules',
  lastRefreshFixtures: 'lastRefreshFixtures',
  lastRefreshControlSchedules: 'lastRefreshControlSchedules',
  lastRefreshUsers: 'lastRefreshUsers',
  lastRefreshTasks: 'lastRefreshTasks',
  lastRefreshProjects: 'lastRefreshTasks',
  busy: 'busy',
  height: 'height',
  images: 'images',
  admin: 'admin',
  project: 'project',
  modified: 'modified',
  user: "user"
} as const;

export type StorageKey = (typeof StorageKeys)[keyof typeof StorageKeys] | string;

export function getValueFromStorage<T = string | null>(key: StorageKey, defaultValue?: T): string | T | null {
  const value = localStorage.getItem(key);

  if (
    value === undefined ||
    value === 'undefined' ||
    value === null ||
    value === 'null'
  ) {
    return defaultValue ?? null;
  }

  return value;
}

export function setValueInStorage(key: StorageKey, value: string | null | undefined): void {
  try {
    if (value === null || value === undefined) {
      localStorage.setItem(key, String(value));
    } else {
      localStorage.setItem(key, value);
    }
  } catch (error) {
    console.log(`Error: ${error}`);
  }
}
