/**
 * Newsletter Controller
 */

const { logger } = require('../config/logger');
const newsletterService = require('../services/newsletterService');

/**
 * POST /api/generate - Generate new newsletter
 */
const generateNewsletter = async (req, res, next) => {
  try {
    const { topics = [] } = req.body;

    if (!topics || topics.length === 0) {
      return res.status(400).json({
        status: 400,
        error: 'At least one topic is required',
      });
    }

    logger.info('Newsletter generation request received', { topics });

    const result = await newsletterService.generateNewsletter({
      topics,
      scheduled: false,
    });

    res.status(201).json({
      status: 201,
      message: 'Newsletter generation started',
      data: result,
    });
  } catch (error) {
    logger.error('Newsletter generation controller error:', error);
    next(error);
  }
};

/**
 * GET /api/articles - Fetch all newsletters
 */
const getArticles = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;

    logger.info('Articles fetch requested', { page, limit });

    const result = await newsletterService.getNewsletters(page, limit);

    res.status(200).json({
      status: 200,
      message: 'Articles retrieved successfully',
      ...result,
    });
  } catch (error) {
    logger.error('Articles fetch controller error:', error);
    next(error);
  }
};

/**
 * GET /api/articles/:id - Get single newsletter
 */
const getArticleById = async (req, res, next) => {
  try {
    const { id } = req.params;

    logger.info('Article fetch requested', { id });

    const result = await newsletterService.getNewsletterById(id);

    res.status(200).json({
      status: 200,
      message: 'Article retrieved successfully',
      ...result,
    });
  } catch (error) {
    logger.error('Article fetch by ID controller error:', error);
    next(error);
  }
};

module.exports = {
  generateNewsletter,
  getArticles,
  getArticleById,
};
