const API_BASE_URL = "http://localhost:5000";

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