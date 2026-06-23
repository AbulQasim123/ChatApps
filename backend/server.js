require("dotenv").config();
const http = require('http');
const { Server } = require("socket.io");
const app = require('./app');
const { connectMongoDB } = require('./config/db');
const chatSocket = require('./sockets/chatSocket');

console.log("URI =", process.env.MONGO_URI);

connectMongoDB(process.env.MONGO_URI);


const server = http.createServer(app);
const io = new Server(server);
chatSocket(io);

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
