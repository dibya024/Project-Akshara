function getCacheKey(currentUser) {
    if (!currentUser) {
        throw new Error("An user is required to access the chat");
    }
    return `akshara-chat-cache:v1:${currentUser}`;
}

export function getConversationId(currentUser, contactName) {
    return [currentUser, contactName].sort().join(":");
}

export function readChatCache(currentUser) {
    const saved = localStorage.getItem(getCacheKey(currentUser));
    return saved ? JSON.parse(saved) : {};
}

export function writeChatCache(currentUser, cache) {
    localStorage.setItem(getCacheKey(currentUser), JSON.stringify(cache));
}