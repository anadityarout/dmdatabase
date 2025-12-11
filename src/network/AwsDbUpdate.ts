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

export const StartEditingItem = async (id, metadata, version, action) => {
    console.log("🚨 DEBUG: Creating new project", id);
    
    // Fix 1: Don't modify the original object
    const metadataToSend = {
        ...metadata
    };
    
    // Fix 2: Make sure images exists
    if (!metadataToSend.images) {
        metadataToSend.images = {};
    }
    
    // Fix 3: Create the exact payload the API expects
    const payload = {
        id: id,
        currentAction: action,
        currentUser: getValueFromStorage(StorageKeys.userId) || "temp-user",
        loginToken: getValueFromStorage(StorageKeys.token) || "temp-token",
        metadata: JSON.stringify(metadataToSend),
        version: version
    };
    
    console.log("📦 Sending this to API:", payload);
    
    try {
        const response = await fetch(`https://mmvll0cqfh.execute-api.us-east-1.amazonaws.com/beta/fixtures`, {
            method: 'POST',
            mode: 'cors',
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(payload)
        });

        console.log("📡 API Response status:", response.status);
        
        const responseText = await response.text();
        console.log("📡 API Response text:", responseText);
        
        let responseJson;
        try {
            responseJson = JSON.parse(responseText);
        } catch (e) {
            console.error("❌ API returned invalid JSON:", responseText);
            throw new Error("Server returned invalid data");
        }

        if (responseJson.version !== undefined) {
            console.log("✅ Project created successfully!");
            return responseJson;
        } else {
            console.error("❌ API Error:", responseJson);
            throw new Error(responseJson.message || "Failed to create project");
        }
    } catch (error) {
        console.error("💥 Network error:", error);
        throw new Error("Cannot connect to server. Check internet connection.");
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

