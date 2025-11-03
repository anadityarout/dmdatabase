// @ts-nocheck
import { Status } from "../software/App";
import { TaskDetails } from "../software/TaskForm";
import { getValueFromStorage, setValueInStorage, StorageKeys } from "../storage/StorageUtils";

export const GetAllTasks = async (cacheOverride) => {
    if (cacheOverride == true) {
        return [...JSON.parse(getValueFromStorage(StorageKeys.tasks, []))];    
    }

    setValueInStorage(StorageKeys.lastRefreshTasks, Date.now().toString())

    const response = await fetch('https://mmvll0cqfh.execute-api.us-east-1.amazonaws.com/beta/tasks', {
        method: 'GET',
        mode: 'cors',
        headers: {
            'Content-Type': 'application/json'
        }
    });

    const responseJson = await response.json();

    setValueInStorage(StorageKeys.tasks, JSON.stringify(responseJson));

    return responseJson;
}

export const DeleteTask = async (id, version) => {
    const response = await fetch(`https://mmvll0cqfh.execute-api.us-east-1.amazonaws.com/beta/tasks?id=${id}`, {
        method: 'POST',
        mode: 'cors',
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            id: id,
            loginToken: getValueFromStorage(StorageKeys.token),
            version: version,
            status: "delete"
        })
    });

    return response.ok;
}

export const CreateTask = async (task: TaskDetails) => {
    console.log(Status.Created + " 23133");
    const response = await fetch(`https://mmvll0cqfh.execute-api.us-east-1.amazonaws.com/beta/tasks?id=${task.id}`, {
        method: 'POST',
        mode: 'cors',
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            id: task.id,
            ownerId: getValueFromStorage(StorageKeys.userId),
            loginToken: getValueFromStorage(StorageKeys.token),
            metadata: JSON.stringify(task),
            status: Status.Created
        })
    });

    const responseJson = await response.json();

    return responseJson;
}

export const PlanTask = async (task: TaskDetails) => {
    const response = await fetch(`https://mmvll0cqfh.execute-api.us-east-1.amazonaws.com/beta/tasks?id=${task.id}`, {
        method: 'POST',
        mode: 'cors',
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            id: task.id,
            ownerId: getValueFromStorage(StorageKeys.userId),
            loginToken: getValueFromStorage(StorageKeys.token),
            metadata: JSON.stringify(task),
            status: Status.Planned
        })
    });

    const responseJson = await response.json();

    return responseJson;
}

export const CompleteTask = async (id, version) => {
    const response = await fetch(`https://mmvll0cqfh.execute-api.us-east-1.amazonaws.com/beta/tasks?id=${id}`, {
        method: 'POST',
        mode: 'cors',
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            id: id,
            ownerId: getValueFromStorage(StorageKeys.userId),
            loginToken: getValueFromStorage(StorageKeys.token),
            version: version,
            status: Status.Completed
        })
    });

    return response.ok;
}

