import { useContext, useState } from "react";
import { AuthContext } from "../authContext.js";
import { login, register, logout } from "../services/auth.api.js";

export const useAuth = () => {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error("useAuth must be used within an AuthProvider");
    }

    const { user, setUser, loading, setLoading } = context;
    const [error, setError] = useState(null);

    const handleLogin = async ({ email, password }) => {
        setLoading(true);
        setError(null);
        try {
            const data = await login({ email, password });
            setUser(data.user);
            return { success: true, user: data.user };
        } catch (err) {
            const message = err.message || "Invalid email or password.";
            setError(message);
            return { success: false, error: message };
        } finally {
            setLoading(false);
        }
    };

    const handleRegister = async ({ username, email, password }) => {
        setLoading(true);
        setError(null);
        try {
            const data = await register({ username, email, password });
            setUser(data.user);
            return { success: true, user: data.user };
        } catch (err) {
            const message = err.message || "Registration failed.";
            setError(message);
            return { success: false, error: message };
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = async () => {
        setLoading(true);
        setError(null);
        try {
            await logout();
            setUser(null);
            return { success: true };
        } catch (err) {
            const message = err.message || "Logout failed.";
            setError(message);
            return { success: false, error: message };
        } finally {
            setLoading(false);
        }
    };

    return { user, loading, error, setError, handleRegister, handleLogin, handleLogout };
};
