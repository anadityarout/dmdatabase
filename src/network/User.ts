// @ts-nocheck
import { Role, User } from '../software/EmployeesList';
import { getValueFromStorage, setValueInStorage, StorageKeys } from '../storage/StorageUtils';

export const UpdateUserRole = async (userId: string, role: Role) => {
    const response = await fetch(`https://mmvll0cqfh.execute-api.us-east-1.amazonaws.com/beta/users`, {
        method: 'POST',
        mode: 'cors',
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            requesterId: getValueFromStorage(StorageKeys.userId),
            loginToken: getValueFromStorage(StorageKeys.token),
            userId: userId,
            role: role.toString()
        })
    });

    if (response.ok) {
        return await response.json()
    } else {
        throw new Error();
    }
}

export const LoginUser = async (userId: string, password: string, newUser: boolean) => {
    const response = await fetch(`https://mmvll0cqfh.execute-api.us-east-1.amazonaws.com/beta/users/login`, {
        method: 'POST',
        mode: 'cors',
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            userId: userId,
            password: password,
            newUser: newUser
        })
    });

    if (response.ok) {
        return await response.json()
    } else {
        throw new Error();
    }
}

export const LogoutUser = async (userId, token) => {
    const response = await fetch(`https://mmvll0cqfh.execute-api.us-east-1.amazonaws.com/beta/users/logout`, {
        method: 'POST',
        mode: 'cors',
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            userId: userId,
            loginToken: token
        })
    });

    if (response.ok) {
        return await response.text() === "true"
    } else {
        throw new Error();
    }
}

export const GetUser = async (username, password) => {
    const response = await fetch('https://mmvll0cqfh.execute-api.us-east-1.amazonaws.com/beta/fixtures', {
        method: 'GET',
        mode: 'cors',
        headers: {
            'Content-Type': 'application/json'
        }
    });

    const responseJson = await response.json();

    return responseJson;
}

export const GetAllUsers = async (): Promise<User[]> => {
    const response = await fetch('https://mmvll0cqfh.execute-api.us-east-1.amazonaws.com/beta/users', {
        method: 'GET',
        mode: 'cors',
        headers: {
            'Content-Type': 'application/json'
        }
    });

    const responseJson = await response.json();

    setValueInStorage(StorageKeys.users, JSON.stringify(responseJson));

    return responseJson;
}

export const DeleteUser = async (userId) => {
    const response = await fetch(`https://mmvll0cqfh.execute-api.us-east-1.amazonaws.com/beta/users`, {
        method: 'POST',
        mode: 'cors',
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            requesterId: getValueFromStorage(StorageKeys.userId),
            loginToken: getValueFromStorage(StorageKeys.token),
            userId: userId,
            action: "delete"
        })
    });

    if (response.ok) {
        return await response.json()
    } else {
        throw new Error();
    }
}

