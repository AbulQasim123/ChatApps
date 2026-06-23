import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import ContactList from "../components/ContactList";
import ChatWindow from "../components/ChatWindow";
import ProfilePanel from "../components/ProfilePanel";
import ImageModal from "../components/ImageModal";

export default function Dashboard() {
    const { user, logout, deleteAccount } = useAuth();
    const navigate = useNavigate();

    const [selectedUser, setSelectedUser] = useState(null);
    const [profileOpen, setProfileOpen] = useState(false);
    const [modalImage, setModalImage] = useState(null);

    const handleLogout = () => {
        logout();
        navigate("/");
    };

    const handleDelete = async () => {
        if (!window.confirm("Are you sure you want to delete your account? This cannot be undone.")) {
            return;
        }
        const ok = await deleteAccount();
        if (ok) navigate("/");
    };

    return (
        <div className="flex h-screen bg-gray-200">
            <ContactList
                selectedUserId={selectedUser?.id}
                onSelectUser={(id, name, image) => setSelectedUser({ id, name, image })}
            />

            <div className="w-3/4 flex flex-col">
                <div className="flex justify-end items-center gap-4 p-3 bg-gray-50">
                    <div
                        onClick={() => setProfileOpen(true)}
                        title="Update Profile"
                        className="cursor-pointer text-sm bg-green-300 text-white font-semibold rounded hover:bg-green-400 duration-200 px-4 py-1.5"
                    >
                        {user?.name ?? "Guest"}
                    </div>
                    <button
                        onClick={handleDelete}
                        title="Delete Account"
                        className="bg-yellow-100 text-yellow-700 text-sm font-semibold px-4 py-1.5 rounded hover:bg-yellow-200 transition duration-200"
                    >
                        Delete Account
                    </button>
                    <button
                        onClick={handleLogout}
                        title="Logout"
                        className="bg-red-100 text-red-600 text-sm font-semibold px-4 py-1.5 rounded hover:bg-red-200 transition duration-200"
                    >
                        Logout
                    </button>
                </div>

                <ChatWindow
                    currentUser={user}
                    selectedUser={selectedUser}
                    onImageClick={setModalImage}
                />
            </div>

            <ProfilePanel open={profileOpen} onClose={() => setProfileOpen(false)} />
            <ImageModal imageUrl={modalImage} onClose={() => setModalImage(null)} />
        </div>
    );
}
