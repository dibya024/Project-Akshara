import { API_BASE_URL } from "./api_config";

// const API_BASE_URL = "http://localhost:5000";


export async function fetchContacts() {
    const response = await fetch(`${API_BASE_URL}/api/contacts`, {
        credentials: "include",
    });
    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.error || "Could not load contacts.");
    }

    return result;
}

export async function addContactByEmail(email) {
    const response = await fetch(`${API_BASE_URL}/api/contacts`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
    });
    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.error || "Could not add contact.");
    }

    return result.contact;
}

export async function fetchContactPresence(contactId) {
    const response = await fetch(`${API_BASE_URL}/api/contacts/${encodeURIComponent(contactId)}/presence`, {
        credentials: "include",
    });
    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.error || "Could not load contact presence info.");
    }

    return result;
}