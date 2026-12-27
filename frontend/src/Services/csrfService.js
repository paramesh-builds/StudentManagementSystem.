
import API_BASE_URL from "./api";

let csrfToken = null;

export function setCsrfToken(token) {
    csrfToken = token || null;
}

export function clearCsrfToken() {
    csrfToken = null;
}

export function fetchCsrfToken() {
    return fetch(`${API_BASE_URL}/csrf`, {
        credentials: "include",
        cache: "no-store"
    }).then(async (response) => {
        if (!response.ok) {
            throw new Error("Failed to initialize CSRF token");
        }

        const data = await response.json();

        if (!data?.token) {
            throw new Error("CSRF token missing from response");
        }

        setCsrfToken(data.token);
        return csrfToken;
    });
}
