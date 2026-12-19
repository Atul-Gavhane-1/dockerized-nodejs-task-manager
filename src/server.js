require('dotenv').config();

const express = require('express');
const path = require('path');

const {
    pool,
    testConnection
} = require('./config/database');

const taskRoutes = require('./routes/taskRoutes');

const app = express();

const PORT = process.env.PORT || 3000;


// Middleware
app.use(express.json());

app.use(express.urlencoded({
    extended: true
}));


// Serve frontend files
app.use(express.static(
    path.join(__dirname, '../public')
));


// API routes
app.use('/api/tasks', taskRoutes);


// Health check endpoint
app.get('/health', async (req, res) => {
    try {
        await pool.query('SELECT 1');

        res.status(200).json({
            status: 'OK',
            application: 'Node.js Task Manager',
            database: 'Connected'
        });

    } catch (error) {
        res.status(503).json({
            status: 'ERROR',
            database: 'Disconnected'
        });
    }
});


// Start application
async function startServer() {
    try {
        await testConnection();

        app.listen(PORT, '0.0.0.0', () => {
            console.log(
                `Task Manager running on port ${PORT}`
            );
        });

    } catch (error) {
        console.error(
            'Application startup failed:',
            error.message
        );

        process.exit(1);
    }
}


// Graceful shutdown
async function shutdown() {
    console.log('Shutting down application...');

    await pool.end();

    process.exit(0);
}

process.on('SIGTERM', shutdown);
process.on('SIGINT', shutdown);


// Start server
startServer();
