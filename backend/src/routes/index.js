/**
 * Main API Routes
 */

const express = require('express');
const router = express.Router();

const newsletterRoutes = require('./newsletter');

// Mount routes
router.use('/', newsletterRoutes);

// API status endpoint
router.get('/status', (req, res) => {
  res.json({
    status: 'API is running',
    timestamp: new Date(),
    version: '1.0.0',
  });
});

module.exports = router;
