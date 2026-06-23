import { useEffect, useRef, useState } from "react";
import { Paperclip, Send } from "lucide-react";
import { chatApi } from "../api/chatApi";
import { getSocket } from "../utils/socket";
import MessageBubble from "./MessageBubble";

const TYPING_TIMEOUT_MS = 1000;

export default function ChatWindow({ currentUser, selectedUser, onImageClick }) {
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState("");
    const [file, setFile] = useState(null);
    const [typingUser, setTypingUser] = useState(null);

    const fileInputRef = useRef(null);
    const messagesEndRef = useRef(null);
    const typingTimerRef = useRef(null);
    const isTypingRef = useRef(false);
    const socket = getSocket();

    // Load message history whenever the selected contact changes
    useEffect(() => {
        if (!selectedUser) return;
        setMessages([]);
        chatApi.getMessages(selectedUser.id).then(({ data }) => {
            if (data.success) setMessages(data.messages);
        });
    }, [selectedUser]);

    // Socket listeners
    useEffect(() => {
        const handleReceive = (msg) => {
            if (msg.receiver === currentUser._id && msg.sender === selectedUser?.id) {
                setMessages((prev) => [...prev, msg]);
            }
        };

        const handleTyping = (data) => {
            if (data.sender === selectedUser?.id && data.receiver === currentUser._id) {
                setTypingUser(data.username);
            }
        };

        const handleStopTyping = (data) => {
            if (data.sender === selectedUser?.id && data.receiver === currentUser._id) {
                setTypingUser(null);
            }
        };

        socket.on("receiveMessage", handleReceive);
        socket.on("userTyping", handleTyping);
        socket.on("userStopTyping", handleStopTyping);

        return () => {
            socket.off("receiveMessage", handleReceive);
            socket.off("userTyping", handleTyping);
            socket.off("userStopTyping", handleStopTyping);
        };
    }, [selectedUser, currentUser, socket]);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    const handleInputChange = (e) => {
        setInput(e.target.value);
        if (!selectedUser) return;

        if (!isTypingRef.current) {
            isTypingRef.current = true;
            socket.emit("typing", {
                sender: currentUser._id,
                receiver: selectedUser.id,
                username: currentUser.name,
            });
        }

        clearTimeout(typingTimerRef.current);
        typingTimerRef.current = setTimeout(() => {
            isTypingRef.current = false;
            socket.emit("stopTyping", { sender: currentUser._id, receiver: selectedUser.id });
        }, TYPING_TIMEOUT_MS);
    };

    const handleSend = async (e) => {
        e.preventDefault();
        const trimmed = input.trim();
        if (!selectedUser || (!trimmed && !file)) return;

        const formData = new FormData();
        formData.append("receiverId", selectedUser.id);
        if (trimmed) formData.append("content", trimmed);
        if (file) formData.append("file", file);

        const { data } = await chatApi.sendMessage(formData);
        if (data.success) {
            setMessages((prev) => [...prev, data.message]);
            socket.emit("sendMessage", data.message);
            setInput("");
            setFile(null);
            if (fileInputRef.current) fileInputRef.current.value = "";
        }
    };

    if (!selectedUser) {
        return (
            <div className="w-3/4 bg-gray-50 flex flex-col p-6 shadow-inner">
                <div className="flex-1 flex items-center justify-center bg-blue-50 rounded-lg text-center">
                    <div className="text-gray-500 text-xl font-medium">
                        Click on a user to start a conversation
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="w-3/4 bg-gray-50 flex flex-col p-6 shadow-inner">
            <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-3 text-lg font-semibold text-gray-800">
                    <img src={selectedUser.image} className="w-10 h-10 rounded-full object-cover border" alt="" />
                    <span>{selectedUser.name}</span>
                </div>
                {typingUser && (
                    <span className="text-sm text-gray-500 italic px-2">{typingUser} is typing...</span>
                )}
            </div>

            <div className="flex-1 overflow-y-auto border border-gray-200 p-4 mb-4 rounded-lg bg-white space-y-2">
                {messages.map((msg) => (
                    <MessageBubble
                        key={msg._id || msg.createdAt}
                        msg={msg}
                        isSender={msg.sender === currentUser._id}
                        onImageClick={onImageClick}
                    />
                ))}
                <div ref={messagesEndRef} />
            </div>

            <form onSubmit={handleSend} className="flex items-center gap-2 relative">
                <input
                    ref={fileInputRef}
                    type="file"
                    className="hidden"
                    id="fileInput"
                    onChange={(e) => setFile(e.target.files[0] || null)}
                />
                <div className="relative w-full">
                    <input
                        type="text"
                        value={input}
                        onChange={handleInputChange}
                        className="w-full border border-gray-300 p-2 pl-10 rounded-md focus:ring-2 focus:ring-blue-400 focus:outline-none"
                        placeholder="Type your message..."
                    />
                    <label
                        htmlFor="fileInput"
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 cursor-pointer hover:text-blue-600"
                    >
                        <Paperclip className="w-5 h-5" />
                    </label>
                    {file && <div className="text-sm text-gray-600 mt-1 ml-2">{file.name}</div>}
                </div>

                <button
                    type="submit"
                    title="Send"
                    className="bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-lg shadow transition duration-200"
                >
                    <Send className="h-5 w-5" />
                </button>
            </form>
        </div>
    );
}
