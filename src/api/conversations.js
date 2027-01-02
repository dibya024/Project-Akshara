import { API_BASE_URL } from "./api_config";

// const API_BASE_URL = "http://localhost:5000";

export async function fetchConversations(currentUser) {
    const response = await fetch(
        `${API_BASE_URL}/api/conversations?user=${encodeURIComponent(currentUser)}`,
        { credentials: "include", }
    );
    if (!response.ok) {
        throw new Error(`Could not load conversations (${response.status}).`);
    }
    return response.json();
}

export async function fetchUnreadCounts() {
    const response = await fetch(
        `${API_BASE_URL}/api/conversations/unread-counts`,
        { credentials: "include", }
    );
    const result= await response.json();

    if (!response.ok) {
        throw new Error(result.error || `Could not load unread counts : (${response.status}).`);
    }
    return result;
}
