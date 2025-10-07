// @ts-nocheck
import { getValueFromStorage, setValueInStorage, StorageKeys } from "../storage/StorageUtils";

export const GetAllProjects = async (cacheOverride) => {
    if (cacheOverride) {
        return [...JSON.parse(getValueFromStorage(StorageKeys.fixtures, []))]
    }
    setValueInStorage(StorageKeys.lastRefreshFixtures, Date.now().toString())

    const response = await fetch('https://mmvll0cqfh.execute-api.us-east-1.amazonaws.com/beta/fixtures', {
        method: 'GET',
        mode: 'cors',
        headers: {
            'Content-Type': 'application/json'
        }
    });

    const responseJson = await response.json();

    setValueInStorage(StorageKeys.fixtures, JSON.stringify(responseJson))
    return responseJson;
}

export const AddItem = async (id, metadata) => {
    const response = await fetch(`https://mmvll0cqfh.execute-api.us-east-1.amazonaws.com/beta/fixtures?id=${id}`, {
        method: 'PUT',
        mode: 'cors',
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            id: id,
            metadata: JSON.stringify(metadata)
        })
    });

    return response.ok;
}

export const StartEditingItem = async (id, metadata, version, action) => {
    metadata.images = {}
    const response = await fetch(`https://mmvll0cqfh.execute-api.us-east-1.amazonaws.com/beta/fixtures`, {
        method: 'POST',
        mode: 'cors',
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            id: id,
            currentAction: action,
            currentUser: getValueFromStorage(StorageKeys.userId),
            loginToken: getValueFromStorage(StorageKeys.token),
            metadata: JSON.stringify(metadata),
            version: version
        })
    });

    const responseJson = await response.json();

    if (responseJson.version) {
        return responseJson;
    } else {
        throw new Error("Failed to update")
    }
}

export const UpdateItem = async (id, metadata) => {
    const response = await fetch(`https://mmvll0cqfh.execute-api.us-east-1.amazonaws.com/beta/fixtures?id=${id}`, {
        method: 'POST',
        mode: 'cors',
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            id: id,
            metadata: JSON.stringify(metadata),
            currentUser: "NONE"
        })
    });

    return response.ok;
}

export const DeleteItem = async (id) => {
    const response = await fetch(`https://mmvll0cqfh.execute-api.us-east-1.amazonaws.com/beta/fixtures`, {
        method: 'POST',
        mode: 'cors',
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            id: id,
            currentAction: "delete",
            requesterId: getValueFromStorage(StorageKeys.userId),
            loginToken: getValueFromStorage(StorageKeys.token)
        })
    });

    return response.ok;
}

