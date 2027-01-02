import { API_BASE_URL } from "./api_config";

// const API_BASE_URL = "http://localhost:5000";

export async function saveDailyUsageSecs({ seconds, timezone }) {
    const response = await fetch(
        `${API_BASE_URL}/api/AppUsage/saveSeconds`,
        {
            method: "POST",
            credentials: "include",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ seconds, timezone })
        }
    );
    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.error || `Unable to save usage stats : (${response.status}).`);
    }

    return result;
};


export async function fetchTodayScreenTimeStats() {
    const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const query = new URLSearchParams({ timezone });

    const response = await fetch(
        `${API_BASE_URL}/api/AppUsage/appscreentime-today?${query}`,
        {
            credentials: "include",
        }
    );
    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.error || `Unable to fetch app screentime stats for today : (${response.status}).`);
    }

    return result;
};
