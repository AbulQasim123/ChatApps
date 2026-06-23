require('dotenv').config();
const express = require('express');
const app = express();
const cors = require('cors');
const path = require('path');
const chatRoutes = require('./routes/chatRoutes');

const authRoutes = require('./routes/authRoutes');
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/api/auth', authRoutes);
app.use('/api/chat', chatRoutes);

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public/index.html'));
});

module.exports = app;
