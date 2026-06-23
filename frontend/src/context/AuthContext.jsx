import { createContext, useContext, useEffect, useState, useCallback } from "react";
import { toast } from "react-toastify";
import { authApi } from "../api/authApi";
import { connectSocket, disconnectSocket } from "../utils/socket";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(() => {
        const token = localStorage.getItem("token");
        const username = localStorage.getItem("username");
        const userId = localStorage.getItem("userId");
        return token ? { token, name: username, _id: userId } : null;
    });
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (user) connectSocket();
        return () => disconnectSocket();
    }, [user]);

    const persistSession = (token, userObj) => {
        localStorage.setItem("token", token);
        localStorage.setItem("username", userObj.name);
        localStorage.setItem("userId", userObj._id);
        setUser({ token, ...userObj });
    };

    const login = useCallback(async ({ email, password }) => {
        setLoading(true);
        try {
            const { data } = await authApi.login({ email, password });
            if (!data.success) {
                return { success: false, errors: data.errors, message: data.message };
            }
            persistSession(data.token, data.user);
            toast.success("Login successful");
            return { success: true };
        } catch (err) {
            const res = err.response?.data;
            toast.error(res?.message || "Error connecting to server");
            return { success: false, errors: res?.errors };
        } finally {
            setLoading(false);
        }
    }, []);

    const register = useCallback(async (formData) => {
        setLoading(true);
        try {
            const { data } = await authApi.register(formData);
            if (!data.success) {
                return { success: false, errors: data.errors, message: data.message };
            }
            toast.success("Registered successfully. Please login.");
            return { success: true };
        } catch (err) {
            const res = err.response?.data;
            toast.error(res?.message || "Error connecting to server");
            return { success: false, errors: res?.errors };
        } finally {
            setLoading(false);
        }
    }, []);

    const updateProfile = useCallback(async (formData, displayName) => {
        try {
            const { data } = await authApi.updateProfile(formData);
            if (data.success) {
                toast.success("Profile updated successfully");
                localStorage.setItem("username", displayName);
                setUser((prev) => ({ ...prev, name: displayName }));
                return { success: true };
            }
            toast.error(data.message || "Update failed");
            return { success: false };
        } catch {
            toast.error("Server error while updating");
            return { success: false };
        }
    }, []);

    const deleteAccount = useCallback(async () => {
        try {
            const { data } = await authApi.deleteAccount();
            if (data.success) {
                toast.success("Account deleted successfully");
                logout();
                return true;
            }
            toast.error("Failed to delete account.");
            return false;
        } catch {
            toast.error("An error occurred while deleting the account.");
            return false;
        }
    }, []);

    const logout = useCallback(() => {
        disconnectSocket();
        localStorage.clear();
        setUser(null);
    }, []);

    return (
        <AuthContext.Provider
            value={{ user, loading, login, register, updateProfile, deleteAccount, logout }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error("useAuth must be used within AuthProvider");
    return ctx;
}
