
import { useEffect, useState } from "react";
import { AuthContext } from "./AuthContext";
import API_BASE_URL from "../Services/api";
import {clearCsrfToken, fetchCsrfToken} from "../Services/csrfService";

function AuthProvider({ children }) {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [username, setUsername] = useState("");
    const [role, setRole] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    async function initializeCsrf() {
        await fetchCsrfToken();
    }

    async function login() {
        await initializeCsrf();
        return checkAuth();
    }

    async function logout() {
        try {
            const csrfToken = await fetchCsrfToken();

            const response = await fetch(`${API_BASE_URL}/logout`, {
                method: "POST",
                credentials: "include",
                headers: {
                    "X-XSRF-TOKEN": csrfToken
                }
            });

            if (!response.ok) {
                throw new Error("Logout Failed");
            }

            setIsAuthenticated(false);
            setUsername("");
            setRole("");
            setError("");

            clearCsrfToken();
            await initializeCsrf();

        } catch (error) {
            clearCsrfToken();
            setError(error.message);
        }
    }

    async function checkAuth() {
        setLoading(true);
        setError("");

        try {
            const response = await fetch(`${API_BASE_URL}/auth/me`, {
                credentials: "include"
            });

            if (!response.ok) {
                throw new Error("Not authenticated");
            }

            const user = await response.json();

            setUsername(user.username);
            setRole(user.role);
            setIsAuthenticated(true);

            return true;

        } catch (error) {
            setError(error.message);
            setIsAuthenticated(false);
            setUsername("");
            setRole("");

            return false;

        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        async function initializeApp() {
            try {
                await initializeCsrf();
                await checkAuth();

            } catch (error) {
                setError(error.message);
                setLoading(false);
            }
        }

        initializeApp();
    }, []);

    return (
        <div>
            <AuthContext.Provider
                value={{
                    isAuthenticated,
                    username,
                    role,
                    loading,
                    error,
                    login,
                    logout
                }}
            >
                {children}
            </AuthContext.Provider>
        </div>
    );
}

export default AuthProvider;
