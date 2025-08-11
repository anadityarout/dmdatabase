export const StorageKeys = {
    token: "token",
    userId: "userId",
    users: 'users',
    tasks: 'tasks',
    fixtures: 'fixtures',
    lastRefreshFixtures: "lastRefreshFixtures",
    lastRefreshUsers: "lastRefreshUsers",
    lastRefreshTasks: "lastRefreshTasks",
    busy: 'busy',
    height: "height",
    images: "images",
    admin: "admin",
    project: "project",
    modified: "modified"
}

export function getValueFromStorage(key, defaultValue) {
    let value = localStorage.getItem(key)

    if (value == undefined ||
        value == "undefined" ||
        value == null ||
        value == "null") {
        value = defaultValue;
    }
    
    return value
}

export function setValueInStorage(key, value) {
    try {
        localStorage.setItem(key, value)
    } catch (error) {
        console.log("Error: " + error);
    }
    
}