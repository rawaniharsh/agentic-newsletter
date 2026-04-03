/**
 * Newsletter API Routes
 */

const express = require('express');
const router = express.Router();
const newsletterController = require('../controllers/newsletterController');
const { validate } = require('../middleware/validation');
const Joi = require('joi');

// Validation schemas
const generateNewsletterSchema = Joi.object({
  topics: Joi.array()
    .items(Joi.string().min(2).max(50))
    .required()
    .messages({
      'array.base': 'Topics must be an array',
      'array.min': 'At least one topic is required',
    }),
});

// Routes
router.post('/generate', validate(generateNewsletterSchema), newsletterController.generateNewsletter);
router.get('/articles', newsletterController.getArticles);
router.get('/articles/:id', newsletterController.getArticleById);

module.exports = router;
