/**
 * Analytics/Logs MongoDB Model
 */

const mongoose = require('mongoose');

const analyticsSchema = new mongoose.Schema(
  {
    eventType: {
      type: String,
      enum: ['newsletter_generated', 'article_viewed', 'article_liked', 'error', 'api_call'],
      required: true,
      index: true,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      index: true,
    },
    newsletterId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Newsletter',
      index: true,
    },
    metadata: {
      userAgent: String,
      ipAddress: String,
      duration: Number,
      topics: [String],
    },
    status: {
      type: String,
      enum: ['success', 'failure', 'pending'],
      default: 'success',
    },
    message: String,
    timestamp: {
      type: Date,
      default: Date.now,
      index: true,
    },
  },
  {
    collection: 'analytics',
  }
);

// TTL Index - keep analytics for 90 days
analyticsSchema.index({ timestamp: 1 }, { expireAfterSeconds: 7776000 });

// Static method for analytics aggregation
analyticsSchema.statics.getStats = async function (startDate, endDate) {
  return this.aggregate([
    {
      $match: {
        timestamp: { $gte: new Date(startDate), $lte: new Date(endDate) },
      },
    },
    {
      $group: {
        _id: '$eventType',
        count: { $sum: 1 },
        avgDuration: { $avg: '$metadata.duration' },
      },
    },
    { $sort: { count: -1 } },
  ]);
};

module.exports = mongoose.model('Analytics', analyticsSchema);
