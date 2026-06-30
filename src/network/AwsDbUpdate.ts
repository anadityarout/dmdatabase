// @ts-nocheck
import { getValueFromStorage, setValueInStorage, StorageKeys } from "../storage/StorageUtils";

// ✅ Safe normalize — always makes metadata a STRING
const normalizeProject = (project) => ({
    ...project,
    metadata: typeof project.metadata === "object"
        ? JSON.stringify(project.metadata)
        : project.metadata
});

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

    // ✅ FIX: Normalize every project's metadata to always be a string
    const normalized = responseJson.map(normalizeProject);

    setValueInStorage(StorageKeys.fixtures, JSON.stringify(normalized));
    return normalized;
}

export const GetProjectById = async (id) => {
    const projects = await GetAllProjects(false);

    const project = projects.find((p) => p.id === id);

    if (!project) return null;

    return {
        ...project,
        metadata:
            typeof project.metadata === "string"
                ? JSON.parse(project.metadata)
                : project.metadata,
    };
};

export const StartEditingItem = async (id, metadata, version, action) => {
    console.log("🚨 DEBUG: Creating new project", id);
    
    const metadataToSend = { ...metadata };
    
    if (!metadataToSend.images) {
        metadataToSend.images = {};
    }
    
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
            // ✅ FIX: Normalize metadata before returning
            return normalizeProject(responseJson);
        } else {
            console.error("❌ API Error:", responseJson);
            throw new Error(responseJson.message || "Failed to create project");
        }
    } catch (error) {
        console.error("💥 Network error:", error);
        throw new Error("Cannot connect to server. Check internet connection.");
    }
}

 export const UpdateItem = async (
    id,
    metadata,
    version = 0
) => {

    const payload = {
        id,

        currentAction: "done",

        currentUser:
            getValueFromStorage(StorageKeys.userId) ||
            "temp-user",

        loginToken:
            getValueFromStorage(StorageKeys.token) ||
            "temp-token",

        metadata: JSON.stringify(metadata),

        version: Number(version ?? 0),
    };

    console.log("UPDATE PAYLOAD", payload);

    const response = await fetch(
        "https://mmvll0cqfh.execute-api.us-east-1.amazonaws.com/beta/fixtures",
        {
            method: "POST",
            mode: "cors",
            headers: {
                Accept: "application/json",
                "Content-Type": "application/json",
            },
            body: JSON.stringify(payload),
        }
    );

    const text = await response.text();

    console.log("UPDATE RESPONSE", text);

    return response.ok;
};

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