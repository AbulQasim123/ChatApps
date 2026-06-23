import { formatTimestamp } from "../utils/formatTime";

export default function MessageBubble({ msg, isSender, onImageClick }) {
    const bubbleAlignment = isSender ? "self-end ml-auto" : "self-start";

    return (
        <div className={`max-w-xs p-2 rounded-xl bg-green-100 text-left shadow text-sm ${bubbleAlignment}`}>
            {msg.fileType === "image" && (
                <img
                    src={msg.fileUrl}
                    className="w-80 rounded mb-1 cursor-pointer"
                    onClick={() => onImageClick(msg.fileUrl)}
                    alt="attachment"
                />
            )}

            {msg.fileType === "file" && (
                <a href={msg.fileUrl} download className="text-blue-500 underline">
                    {msg.fileUrl.split("/").pop()}
                </a>
            )}

            {msg.content && <div className="font-semibold">{msg.content}</div>}

            <div className="text-gray-500 text-right text-xs mt-1">
                {formatTimestamp(msg.createdAt || new Date())}
            </div>
        </div>
    );
}
