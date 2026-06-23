import api from "./axiosInstance";

export const authApi = {
    login: (payload) => api.post("/auth/login", payload),

    register: (formData) =>
        api.post("/auth/register", formData, {
            headers: { "Content-Type": "multipart/form-data" },
        }),

    me: () => api.get("/auth/me"),

    updateProfile: (formData) =>
        api.put("/auth/update", formData, {
            headers: { "Content-Type": "multipart/form-data" },
        }),

    deleteAccount: () => api.delete("/auth/delete"),

    getUsers: (search = "") => api.get("/auth/users", { params: { search } }),
};
