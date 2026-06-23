const express = require('express');
const router = express.Router();
const { getAllUsers } = require('../controllers/userController');
const authMiddleware = require('../middleware/auth');
const { register, login, deleteAccount, me, update } = require('../controllers/authController');
const multer = require("multer");
const path = require("path");

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, path.join(__dirname, "../public/uploads"));
    },
    filename: function (req, file, cb) {
        const fileName = `${Date.now()}-${file.originalname}`;
        cb(null, fileName);
    }
});
const upload = multer({ storage: storage });


router.post('/register', upload.single("profile"), register);
router.post('/login', login);
router.get('/me', authMiddleware, me);
router.put('/update', authMiddleware, upload.single("profile"), update);
router.delete('/delete', authMiddleware, deleteAccount);
router.get('/users', authMiddleware, getAllUsers);


module.exports = router;