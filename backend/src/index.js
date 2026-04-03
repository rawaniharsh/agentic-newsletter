/**
 * Main entry point for the Agentic AI Backend
 */

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
require('dotenv').config();

const { connectDatabase } = require('./config/database');
const { initializeLogger, logger } = require('./config/logger');
const { initializeScheduler } = require('./config/scheduler');
const errorHandler = require('./middleware/errorHandler');
const apiRoutes = require('./routes');

// Initialize logger
initializeLogger();

const app = express();
const PORT = process.env.PORT || 5000;

// Security Middleware
app.use(helmet());
app.use(cors());

// Body Parser
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// Logging Middleware
app.use((req, res, next) => {
  logger.info(`${req.method} ${req.path}`);
  next();
});

// Health Check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date() });
});

// API Routes
app.use('/api', apiRoutes);

// 404 Handler
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Error Handler (must be last)
app.use(errorHandler);

// Initialize Application
async function initializeApp() {
  try {
    // Connect to MongoDB
    await connectDatabase();
    logger.info('✓ Database connected');

    // Initialize Scheduler
    if (process.env.SCHEDULER_ENABLED === 'true') {
      initializeScheduler();
      logger.info('✓ Scheduler initialized');
    }

    // Start Server
    app.listen(PORT, () => {
      logger.info(`✓ Server running on port ${PORT}`);
      logger.info(`Environment: ${process.env.NODE_ENV}`);
    });
  } catch (error) {
    logger.error('Failed to initialize application:', error);
    process.exit(1);
  }
}

// Handle graceful shutdown
process.on('SIGINT', () => {
  logger.info('Shutting down gracefully...');
  process.exit(0);
});

process.on('unhandledRejection', (reason, promise) => {
  logger.error('Unhandled Rejection at:', promise, 'reason:', reason);
});

initializeApp();

module.exports = app;
