// @ts-nocheck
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

export const DeleteTask = async (id) => {
    const response = await fetch(`https://mmvll0cqfh.execute-api.us-east-1.amazonaws.com/beta/tasks?id=${id}`, {
        method: 'POST',
        mode: 'cors',
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            id: id,
            action: "delete"
        })
    });

    return response.ok;
}

export const CreateTask = async (task) => {
    const startTime = Date.now()
    const response = await fetch(`https://mmvll0cqfh.execute-api.us-east-1.amazonaws.com/beta/tasks?id=${id}`, {
        method: 'POST',
        mode: 'cors',
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            id: id + "-" + startTime,
            ownerId: getValueFromStorage(StorageKeys.userId),
            loginToken: getValueFromStorage(StorageKeys.token),
            metadata: JSON.stringify(metadata ?? {}),
            startTime: startTime,
            action: "start",
            version: 1
        })
    });

    const responseJson = await response.json();

    return responseJson;
}

export const EndTask = async (id, metadata) => {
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
            metadata: JSON.stringify(metadata ?? {}),
            version: 1,
            endTime: Date.now(),
            action: "end",
        })
    });

    return response.ok;
}

