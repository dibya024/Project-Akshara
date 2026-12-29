const API_BASE_URL = "http://localhost:5000";

export async function saveDailyUsageSecs({seconds, timezone}) {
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
}
