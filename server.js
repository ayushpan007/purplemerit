const express = require('express');
const http = require('http');
const cors = require('cors');
const helmet = require('helmet');
require('dotenv').config();

const routes = require('./routes');
const connectDB = require('./config/db');
require('./db/redis'); // initialize redis

const { initSocket } = require('./sockets');
const { port: PORT } = require('./config/env');

const app = express();

// CORS configuration
const corsOptions = {
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
    credentials: true,
};

const startServer = async () => {
    try {
        // 🔹 Connect Databases (Postgres + Mongo)
        await connectDB();

        // 🔹 Global Middleware
        app.use(helmet());
        app.use(cors(corsOptions));
        app.use(express.json());
        app.use(express.urlencoded({ extended: false }));

        // 🔹 Routes
        app.use('/', routes);

        // 🔹 404 Handler
        app.use((req, res) => {
            res.status(404).json({ message: 'Resource not found' });
        });

        // 🔹 Error Handler
        app.use((err, req, res, next) => {
            console.error('Error:', err);
            res.status(500).json({ message: 'Internal Server Error' });
        });

        // 🔹 Create HTTP server
        const server = http.createServer(app);

        // 🔹 Initialize Socket.IO
        initSocket(server);

        // 🔹 Start server
        server.listen(PORT, () => {
            console.log(`🚀 Server running on http://localhost:${PORT}`);
        });

        // 🔹 Graceful shutdown
        const shutdown = (signal) => {
            console.log(`${signal} received. Shutting down gracefully...`);
            server.close(() => {
                console.log('HTTP server closed.');
                process.exit(0);
            });
        };

        process.on('SIGINT', shutdown);
        process.on('SIGTERM', shutdown);

        process.on('unhandledRejection', (reason) => {
            console.error('Unhandled Rejection:', reason);
            shutdown('UNHANDLED_REJECTION');
        });

        process.on('uncaughtException', (err) => {
            console.error('Uncaught Exception:', err);
            shutdown('UNCAUGHT_EXCEPTION');
        });
    } catch (err) {
        console.error('Critical startup error:', err);
        process.exit(1);
    }
};

startServer();
