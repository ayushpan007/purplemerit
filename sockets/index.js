const { Server } = require('socket.io');
const jwt = require('jsonwebtoken');

let io;

const initSocket = (httpServer) => {
    io = new Server(httpServer, {
        cors: {
            origin: '*',
        },
    });

    io.use((socket, next) => {
        try {
            const token = socket.handshake.auth?.token;
            if (!token) return next(new Error('Unauthorized'));

            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            socket.user = decoded;

            next();
        } catch (err) {
            next(new Error('Unauthorized'));
        }
    });

    io.on('connection', (socket) => {
        console.log('Socket connected:', socket.user.email);

        socket.on('join-project', (projectId) => {
            socket.join(`project:${projectId}`);
            console.log(`User joined project room: ${projectId}`);
        });

        socket.on('disconnect', () => {
            console.log('Socket disconnected:', socket.user.email);
        });
    });

    return io;
};

const getIO = () => {
    if (!io) {
        throw new Error('Socket.io not initialized');
    }
    return io;
};

module.exports = {
    initSocket,
    getIO,
};
