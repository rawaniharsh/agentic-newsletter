/**
 * Database Configuration
 */

const mongoose = require('mongoose');
const { logger } = require('./logger');

const connectDatabase = async () => {
  try {
    const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/agentic-ai';
    
    await mongoose.connect(uri, {
      retryWrites: true,
      w: 'majority',
    });

    logger.info('MongoDB connected successfully');
    
    // Connection event handlers
    mongoose.connection.on('error', (error) => {
      logger.error('MongoDB connection error:', error);
    });

    mongoose.connection.on('disconnected', () => {
      logger.warn('MongoDB disconnected');
    });

    return mongoose.connection;
  } catch (error) {
    logger.error('MongoDB connection failed:', error.message);
    throw error;
  }
};

const disconnectDatabase = async () => {
  try {
    await mongoose.disconnect();
    logger.info('MongoDB disconnected');
  } catch (error) {
    logger.error('Error disconnecting from MongoDB:', error.message);
    throw error;
  }
};

module.exports = {
  connectDatabase,
  disconnectDatabase,
  mongoose,
};
