import { useEffect, useState } from "react";
import { authApi } from "../api/authApi";

export default function ContactList({ selectedUserId, onSelectUser }) {
    const [users, setUsers] = useState([]);
    const [search, setSearch] = useState("");
    const [loadError, setLoadError] = useState(false);

    useEffect(() => {
        const handle = setTimeout(() => {
            loadContacts(search);
        }, 300);
        return () => clearTimeout(handle);
    }, [search]);

    const loadContacts = async (query) => {
        try {
            const { data } = await authApi.getUsers(query);
            if (data.success) {
                setUsers(data.users);
                setLoadError(false);
            } else {
                setUsers([]);
            }
        } catch {
            setLoadError(true);
        }
    };

    return (
        <div className="w-1/4 bg-white shadow-lg p-4 flex flex-col">
            <h2 className="text-xl font-bold text-blue-700 mb-4">Contacts</h2>
            <input
                type="text"
                placeholder="Search..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full p-2 mb-4 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-300 focus:outline-none"
            />
            <ul className="space-y-2 overflow-y-auto flex-1 pr-1">
                {loadError && (
                    <li className="text-center text-red-500 py-4">Failed to load contacts</li>
                )}
                {!loadError && users.length === 0 && (
                    <li className="text-center text-red-500 py-4">No contacts found</li>
                )}
                {!loadError &&
                    users.map((u) => {
                        const isActive = u._id === selectedUserId;
                        const profileImage = u.profile ? `/uploads/${u.profile}` : "/uploads/default-avatar.png";
                        return (
                            <li
                                key={u._id}
                                onClick={() => onSelectUser(u._id, u.name, profileImage)}
                                className={`flex items-center gap-3 cursor-pointer p-2 rounded hover:bg-blue-100 ${isActive ? "bg-blue-300 font-bold" : ""
                                    }`}
                            >
                                <img
                                    src={profileImage}
                                    alt={u.name}
                                    className="w-10 h-10 rounded-full object-cover border"
                                />
                                <span className="text-blue-900 font-medium">{u.name}</span>
                            </li>
                        );
                    })}
            </ul>
        </div>
    );
}
