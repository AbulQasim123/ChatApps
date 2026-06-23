import { useEffect, useState } from "react";
import { authApi } from "../api/authApi";
import { useAuth } from "../context/AuthContext";

export default function ProfilePanel({ open, onClose }) {
    const { updateProfile } = useAuth();
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [file, setFile] = useState(null);
    const [preview, setPreview] = useState("/uploads/default-avatar.png");

    useEffect(() => {
        if (open) loadMe();
    }, [open]);

    const loadMe = async () => {
        try {
            const { data } = await authApi.me();
            if (data.success) {
                setName(data.user.name);
                setEmail(data.user.email);
                setPreview(data.user.profile ? `/uploads/${data.user.profile}` : "/uploads/default-avatar.png");
            }
        } catch {
            // ignore — handled globally via 401 interceptor if session expired
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const formData = new FormData();
        formData.append("name", name.trim());
        formData.append("email", email.trim());
        formData.append("password", password);
        if (file) formData.append("profile", file);

        const result = await updateProfile(formData, name.trim());
        if (result.success) onClose();
    };

    return (
        <div
            className={`fixed top-0 right-0 h-full w-80 bg-white shadow-lg transform transition-transform duration-300 z-50 ${open ? "translate-x-0" : "translate-x-full"
                }`}
        >
            <div className="p-4 border-b flex justify-between items-center">
                <h2 className="text-lg font-semibold text-gray-700">Update Profile</h2>
                <button onClick={onClose} className="text-gray-600 hover:text-red-500 text-2xl">
                    &times;
                </button>
            </div>

            <div className="flex flex-col items-center mt-4">
                <img
                    src={preview}
                    alt="Profile"
                    className="w-24 h-24 rounded-full object-cover border-2 border-blue-500 shadow-md"
                />
            </div>

            <form onSubmit={handleSubmit} className="p-4 space-y-4">
                <div>
                    <label className="block text-sm text-gray-600 mb-1">Name</label>
                    <input
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full border rounded px-3 py-2"
                    />
                </div>
                <div>
                    <label className="block text-sm text-gray-600 mb-1">Email</label>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full border rounded px-3 py-2"
                    />
                </div>
                <div>
                    <label className="block text-sm text-gray-600 mb-1">Password</label>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full border rounded px-3 py-2"
                    />
                </div>
                <div>
                    <label className="block text-sm text-gray-600 mb-1">Profile Picture</label>
                    <input
                        type="file"
                        onChange={(e) => setFile(e.target.files[0])}
                        className="w-full border rounded px-2 py-1"
                    />
                </div>
                <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">
                    Update Profile
                </button>
            </form>
        </div>
    );
}
