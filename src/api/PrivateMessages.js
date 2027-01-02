import { API_BASE_URL } from "./api_config";

// const API_BASE_URL = "http://localhost:5000";

export async function fetchPrivateMessages() {
    const response = await fetch(
        `${API_BASE_URL}/api/PrivateMessages/under-review`,
        { credentials: "include", }
    );
    if (!response.ok) {
        throw new Error(`Could not load messages stats : (${response.status}).`);
    }
    return response.json();
}

export async function fetchMostFrequentContact() {
    const response = await fetch(`${API_BASE_URL}/api/PrivateMessages/most-frequent-contact`, { credentials: "include" });

    if (!response.ok) {
        throw new Error(`Unable to load most frequent contact (${response.status}).`);
    }
    return response.json();
}