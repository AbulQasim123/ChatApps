const Message = require('../models/Message');

// Send a message
const sendMessage = async (req, res) => {
    try {
        const { receiverId, content } = req.body;
        const file = req.file;
        if (!receiverId && !content && !file) {
            return res.status(400).json({ success: false, message: "No content or file sent" });
        }

        const newMessage = new Message({
            sender: req.user.id,
            receiver: receiverId,
            content: content || "",
            fileUrl: file ? `uploads/${file.filename}` : "",
            fileType: file
                ? file.mimetype.startsWith("image")
                    ? "image"
                    : "file"
                : "text"
        });

        await newMessage.save();

        res.status(201).json({ success: true, message: newMessage });
    } catch (error) {
        res.status(500).json({ success: false, message: "Message send failed", error: error.message });
    }
};

// Get chat history with another user
const getMessages = async (req, res) => {
    const { userId } = req.params;
    const currentUserId = req.user.id;

    try {
        const messages = await Message.find({
            $or: [
                { sender: currentUserId, receiver: userId },
                { sender: userId, receiver: currentUserId }
            ]
        }).sort({ timestamp: 1 });

        res.status(200).json({
            success: true,
            messages
        });
    } catch (err) {
        console.error("Error fetching messages:", err);
        res.status(500).json({
            success: false,
            message: "Failed to retrieve messages",
            error: err.message
        });
    }
};

// Search for users
const filterUsers = async (req, res) => {
    try {
        const search = req.query.search || "";

        const users = await User.find({
            name: { $regex: search, $options: 'i' },
            _id: { $ne: req.user.id }
        }).select('_id name');

        res.json({ success: true, users });
    } catch (err) {
        console.error("User Search Error:", err);
        res.status(500).json({ success: false, message: "Server error" });
    }
}

module.exports = { sendMessage, getMessages, filterUsers };
