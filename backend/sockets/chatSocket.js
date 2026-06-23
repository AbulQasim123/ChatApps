module.exports = function (io) {
    io.on('connection', (socket) => {
        console.log('User connected:', socket.id);

        socket.on('sendMessage', (data) => {
            io.emit('receiveMessage', data);
        });

        socket.on('typing', (data) => {
            socket.broadcast.emit('userTyping', data);
        });

        socket.on('stopTyping', (data) => {
            socket.broadcast.emit('userStopTyping', data);
        });

        socket.on('disconnect', () => {
            console.log('User disconnected');
        });
    });
};