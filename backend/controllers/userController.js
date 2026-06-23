const User = require('../models/User');

const getAllUsers = async (req, res) => {
    try {
        const search = req.query.search || "";

        const users = await User.find({
            _id: { $ne: req.user.id },
            name: { $regex: search, $options: "i" },
        }).select('_id name email profile');

        res.status(200).json({ success: true, users });
    } catch (err) {
        res.status(500).json({ success: false, message: 'Failed to fetch users' });
    }
};

module.exports = { getAllUsers };
