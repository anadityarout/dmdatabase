// @ts-nocheck
import { ProjectDetails } from "../software/ProjectForm";
import { getValueFromStorage, setValueInStorage, StorageKeys } from "../storage/StorageUtils";

const BASE_URL = 'https://mmvll0cqfh.execute-api.us-east-1.amazonaws.com/beta/projects';

export interface ProjectDetailsPayload {
    projectId: string,
    ownerId: string,
    metadata: string,
    version: number
}

export const GetAllProjects = async (cacheOverride): Promise<ProjectDetailsPayload[]> => {
    if (cacheOverride == true) {
        return [...JSON.parse(getValueFromStorage(StorageKeys.projects, []).toString())];
    }

    setValueInStorage(StorageKeys.lastRefreshProjects, Date.now().toString())

    const response = await fetch(BASE_URL, {
        method: 'GET',
        mode: 'cors',
        headers: {
            'Content-Type': 'application/json'
        }
    });

    const responseJson = await response.json();

    setValueInStorage(StorageKeys.projects, JSON.stringify(responseJson));

    return responseJson;
}

export const DeleteProject = async (id: string) => {
    const response = await fetch(BASE_URL, {
        method: 'POST',
        mode: 'cors',
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            projectId: id,
            action: "delete"
        })
    });

    return response.ok;
}

export const CreateProject = async (project: ProjectDetails) => {
    const response = await fetch(BASE_URL, {
        method: 'PUT',
        mode: 'cors',
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            projectId: project.id,
            ownerId: getValueFromStorage(StorageKeys.userId),
            loginToken: getValueFromStorage(StorageKeys.token),
            metadata: JSON.stringify(project),
            version: project.version
        })
    });

    const responseJson = await response.json();

    return JSON.parse(responseJson);
}

