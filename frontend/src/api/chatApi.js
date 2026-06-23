import api from "./axiosInstance";

export const chatApi = {
    getMessages: (withUserId) => api.get(`/chat/messages/${withUserId}`),

    sendMessage: (formData) =>
        api.post("/chat/send", formData, {
            headers: { "Content-Type": "multipart/form-data" },
        }),
};
