import { API_BASE_URL } from "./api_config";

// const API_BASE_URL = "http://localhost:5000";

export async function signUpAccount({ name, email, password }) {
    const response = await fetch(`${API_BASE_URL}/api/auth/signup`, {
        credentials: "include",
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
    });

    const result = await response.json();
    if (!response.ok) {
        throw new Error(result.error || `Signup failed (${response.status}).`);
    }

    return result.user;
}

export async function loginAccount({ email, password }) {
    const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ email, password }),
    });

    const result = await response.json();
    if (!response.ok) {
        throw new Error(result.error || `Login failed (${response.status}).`);
    }

    return result.user;
}

export async function fetchCurrentUser() {
    const response = await fetch(`${API_BASE_URL}/api/auth/me`, {
        credentials: "include",
    });
    if (response.status === 401) {
        return null;
    }

    const result = await response.json();
    if (!response.ok) {
        throw new Error(result.error || `Unable to restore session (${response.status}).`);
    }

    return result.user;
}

export async function logOutAccount() {
    const response = await fetch(`${API_BASE_URL}/api/auth/logout`, {
        method: "POST",
        credentials: "include",
    });
    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.error || `Logout failed (${response.status}).`);
    }
    return result;
}

export async function updateProfileFields({ field, value }) {
    const response = await fetch(`${API_BASE_URL}/api/auth/profileUpdates`, {
        method: "PATCH",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ field, value }),
    });
    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.error || `Profile updatation failed (${response.status}).`);
    }
    return result.user;
}


export async function deleteMyAccount() {
    const response = await fetch(`${API_BASE_URL}/api/auth/account`, {
        method: "DELETE",
        credentials: "include",
    });
    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.error || `Failed to delete Account (${response.status}).`);
    }
    return result;
}