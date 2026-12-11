const API_BASE_URL = "http://localhost:5000";


export async function fetchSocialPosts() {
    const response = await fetch(
        `${API_BASE_URL}/api/SocialPosts`,
        { credentials: "include", }
    );
    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.error || "Unable to load posts.");
    }
    return result.posts;
}

export async function fetchSocialPostsPage(cursor) {
    const params = new URLSearchParams({ limit: "4" });

    if (cursor) {
        params.set("cursorCreatedAt", cursor.createdAt);
        params.set("cursorId", cursor.id);
    }

    const response = await fetch(
        `${API_BASE_URL}/api/SocialPosts?${params}`,
        { credentials: "include", }
    );
    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.error || "Unable to load posts.");
    }
    return { posts: result.posts, nextCursor: result.nextCursor };
}


export async function createSocialPosts(postMessage) {
    const response = await fetch(
        `${API_BASE_URL}/api/SocialPosts`,
        {
            method: "POST",
            credentials: "include",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ postMessage }),
        }
    );
    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.error || "Unable to create posts.");
    }
    return result.post;
}