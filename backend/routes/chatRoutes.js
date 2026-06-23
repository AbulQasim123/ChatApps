const express = require('express');
const router = express.Router();
const { sendMessage, getMessages , filterUsers } = require('../controllers/chatController');
const authMiddleware = require('../middleware/auth');
const upload = require("../middleware/upload");

router.post('/send',  upload.single("file"), authMiddleware, sendMessage);
router.get('/messages/:userId', authMiddleware, getMessages); 
router.get('/filter-users', authMiddleware, filterUsers);

module.exports = router;