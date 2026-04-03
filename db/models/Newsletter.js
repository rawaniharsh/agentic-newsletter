/**
 * Newsletter MongoDB Model
 */

const mongoose = require('mongoose');

const newsletterSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 200,
      index: true,
    },
    content: {
      type: String,
      required: true,
    },
    markdown: {
      type: String,
      required: true,
    },
    topics: {
      type: [String],
      required: true,
      index: true,
    },
    sources: [{
      title: String,
      link: String,
      source: String,
      summary: String,
      published_date: Date,
      quality_score: Number,
      fact_checked: Boolean,
    }],
    status: {
      type: String,
      enum: ['draft', 'published', 'archived'],
      default: 'draft',
      index: true,
    },
    author: {
      type: String,
      default: 'AI Writer',
    },
    isScheduled: {
      type: Boolean,
      default: false,
    },
    generatedAt: {
      type: Date,
      default: Date.now,
    },
    views: {
      type: Number,
      default: 0,
    },
    likes: {
      type: Number,
      default: 0,
    },
    tags: [String],
    seoMetadata: {
      keywords: [String],
      description: String,
      openGraphImage: String,
    },
  },
  {
    timestamps: true,
    collection: 'newsletters',
  }
);

// Indexes for performance
newsletterSchema.index({ createdAt: -1 });
newsletterSchema.index({ topics: 1, status: 1 });
newsletterSchema.index({ generatedAt: -1 });

// Virtual for excerpt
newsletterSchema.virtual('excerpt').get(function () {
  return this.content.substring(0, 200) + '...';
});

// Method to toggle status
newsletterSchema.methods.publish = function () {
  this.status = 'published';
  return this.save();
};

newsletterSchema.methods.archive = function () {
  this.status = 'archived';
  return this.save();
};

// Static method to get trending topics
newsletterSchema.statics.getTrendingTopics = async function (limit = 10) {
  return this.aggregate([
    { $match: { status: 'published' } },
    { $unwind: '$topics' },
    { $group: { _id: '$topics', count: { $sum: 1 } } },
    { $sort: { count: -1 } },
    { $limit: limit },
  ]);
};

module.exports = mongoose.model('Newsletter', newsletterSchema);
