import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:3000",
    withCredentials: true
});

function toApiError(err, fallbackMessage) {
    const message = err?.response?.data?.message || err?.message || fallbackMessage;
    return new Error(message);
}

export async function register({ username, email, password }) {
    try {
        const response = await api.post("/api/auth/register", {
            username,
            email,
            password
        });
        return response.data;
    } catch (err) {
        throw toApiError(err, "Registration failed. Please try again.");
    }
}

export async function login({ email, password }) {
    try {
        const response = await api.post("/api/auth/login", {
            email,
            password
        });
        return response.data;
    } catch (err) {
        throw toApiError(err, "Login failed. Please check your credentials.");
    }
}

export async function logout() {
    try {
        const response = await api.post("/api/auth/logout");
        return response.data;
    } catch (err) {
        throw toApiError(err, "Logout failed.");
    }
}

export async function getMe() {
    try {
        const response = await api.get("/api/auth/get-me");
        return response.data;
    } catch (err) {
        throw toApiError(err, "Failed to fetch current user.");
    }
}
