const User = require('../models/User');
const { generateToken } = require('../utils/jwt');
const Password = require('../utils/hash-password');
const { registerSchema, loginSchema } = require('../validator/userValidator');


const formatValidationErrors = (joiError) => {
    const errors = {};
    joiError.details.forEach((err) => {
        const field = err.path[0];
        if (!errors[field]) {
            errors[field] = err.message;
        }
    });
    return errors;
};

// Register
const register = async (req, res) => {
    const { error } = registerSchema.validate(req.body, { abortEarly: false });

    if (error) {
        return res.status(400).json({
            success: false,
            message: 'Validation error',
            errors: formatValidationErrors(error)
        });
    }

    const { name, email, password } = req.body;

    try {
        const existing = await User.findOne({ email });
        if (existing) {
            return res.status(400).json({
                success: false,
                message: 'User already exists',
            });
        }

        const hashedPassword = await Password.hashPassword(password);
        const profile = req.file ? req.file.filename : null;
        const user = new User({ name, email, password: hashedPassword, profile });
        await user.save();

        res.status(201).json({
            success: true,
            message: 'User registered successfully, please login',
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: 'Registration failed',
            error: err.message
        });
    }
};

// Login
const login = async (req, res) => {
    const { error } = loginSchema.validate(req.body, { abortEarly: false });

    if (error) {
        return res.status(400).json({
            success: false,
            message: 'Validation error',
            errors: formatValidationErrors(error)
        });
    }

    const { email, password } = req.body;

    try {
        const user = await User.findOne({ email });

        if (!user || !(await Password.comparePassword(password, user.password))) {
            return res.status(401).json({
                success: false,
                message: 'Invalid email or password',
            });
        }

        const token = generateToken(user);
        res.status(200).json({
            success: true,
            message: 'Login successful',
            user: {
                _id: user._id,
                name: user.name,
                email: user.email
            },
            token
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: 'Login failed',
            error: err.message
        });
    }
};

// Logout
const logout = (req, res) => {
    try {
        res.status(200).json({
            success: true,
            message: 'Logout successful'
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: 'Logout failed',
            error: err.message
        });
    }
}

// Me
const me = async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select('-password');
        res.status(200).json({
            success: true,
            user
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: 'Failed to fetch user',
            error: err.message
        });
    }
}

// Update
const update = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        const user = await User.findById(req.user.id);

        if (!user) {
            return res.status(404).json({ success: false, message: "User not found" });
        }

        if (name) user.name = name;
        if (email) user.email = email;
        if (password) user.password = await Password.hashPassword(password);
        if (req.file) user.profile = req.file.filename;

        await user.save();
        res.json({ success: true, message: "Profile updated" });
    } catch (err) {
        console.error("Update error:", err);
        res.status(500).json({ success: false, message: "Update failed" });
    }
};

// Delete
const deleteAccount = async (req, res) => {
    try {
        const userId = req.user.id;
        await User.findByIdAndDelete(userId);

        return res.status(200).json({
            success: true,
            message: "Account deleted successfully."
        });
    } catch (error) {
        console.error("Error deleting account:", error);
        return res.status(500).json({
            success: false,
            message: "Server error."
        });
    }
};
module.exports = { login, register, logout, deleteAccount, me, update };
