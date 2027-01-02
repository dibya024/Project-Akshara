import { API_BASE_URL } from "./api_config";

// const API_BASE_URL = "http://localhost:5000";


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


export async function viewsCountPost(postId) {
    const response = await fetch(`${API_BASE_URL}/api/SocialPosts/views/${postId}`,
        { credentials: "include", method: "POST" });

    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.error || "Unable to update views count");
    }

    return result;
}

export async function fetchTotalPostViews() {
    const response = await fetch(`${API_BASE_URL}/api/SocialPosts/allPostViews`,
        { credentials: "include", });

    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.error || "Unable to load total views count");
    }

    return result;
}

async function sendPostRelationRequest(postId, relation, method) {
    const paths = {
        like: "like", subscribe: "subscribe",
    }
    const path = paths[relation];
    if (!path) throw new Error("Unsupported post action!");

    const response = await fetch(
        `${API_BASE_URL}/api/SocialPosts/${postId}/${path}`,
        {
            method,
            credentials: "include",
        }
    );
    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.error || "Unable to update post action.");
    }
    return result;
}

export const likeSocialPost = (postId) => sendPostRelationRequest(postId, "like", "POST");
export const unlikeSocialPost = (postId) => sendPostRelationRequest(postId, "like", "DELETE");

export const subscribeAcc = (ownerId) => sendPostRelationRequest(ownerId, "subscribe", "POST");
export const unsubscribeAcc = (ownerId) => sendPostRelationRequest(ownerId, "subscribe", "DELETE");
