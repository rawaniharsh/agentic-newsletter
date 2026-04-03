/**
 * Newsletter Service - handles newsletter generation workflow
 */

const { logger } = require('../config/logger');
const { PythonShell } = require('python-shell');
const Newsletter = require('../../../db/models/Newsletter');
const path = require('path');

/**
 * Generate a new newsletter by orchestrating agents
 */
const generateNewsletter = async (options = {}) => {
  const {
    topics = [],
    scheduled = false,
  } = options;

  try {
    logger.info('Starting newsletter generation workflow', { topics, scheduled });

    // Call Python agent service
    const agentResult = await callPythonAgents(topics);

    if (!agentResult || !agentResult.content) {
      throw new Error('No newsletter content generated from agents');
    }

    // Save to database
    const newsletter = new Newsletter({
      title: agentResult.title || `Newsletter - ${new Date().toLocaleDateString()}`,
      content: agentResult.content,
      markdown: agentResult.markdown,
      topics,
      sources: agentResult.sources || [],
      status: 'published',
      generatedAt: new Date(),
      isScheduled: scheduled,
    });

    const saved = await newsletter.save();
    logger.info('Newsletter saved successfully', { id: saved._id });

    return {
      success: true,
      id: saved._id,
      title: saved.title,
      topics,
      createdAt: saved.createdAt,
    };
  } catch (error) {
    logger.error('Newsletter generation failed:', error.message);
    throw error;
  }
};

/**
 * Call Python agent service via PythonShell
 */
const callPythonAgents = async (topics) => {
  return new Promise((resolve, reject) => {
    const pythonPath = path.join(__dirname, '../../agents/src/main.py');

    const options = {
      mode: 'json',
      pythonPath: 'python3',
      args: [JSON.stringify({ topics })],
      scriptPath: path.dirname(pythonPath),
    };

    PythonShell.run('main.py', options, function (err, results) {
      if (err) {
        logger.error('Python agent error:', err);
        reject(err);
      }

      try {
        const result = results && results.length > 0 
          ? (typeof results[0] === 'string' ? JSON.parse(results[0]) : results[0])
          : null;
        
        if (!result) {
          reject(new Error('No result from Python agents'));
        }

        resolve(result);
      } catch (parseError) {
        logger.error('Failed to parse Python agent response:', parseError);
        reject(parseError);
      }
    });
  });
};

/**
 * Fetch all newsletters with pagination
 */
const getNewsletters = async (page = 1, limit = 10) => {
  try {
    const skip = (page - 1) * limit;
    
    const [newsletters, total] = await Promise.all([
      Newsletter.find()
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .select('-__v'),
      Newsletter.countDocuments(),
    ]);

    return {
      success: true,
      data: newsletters,
      pagination: {
        total,
        page,
        limit,
        pages: Math.ceil(total / limit),
      },
    };
  } catch (error) {
    logger.error('Error fetching newsletters:', error.message);
    throw error;
  }
};

/**
 * Get newsletter by ID
 */
const getNewsletterById = async (id) => {
  try {
    const newsletter = await Newsletter.findById(id);
    
    if (!newsletter) {
      const error = new Error('Newsletter not found');
      error.status = 404;
      throw error;
    }

    return {
      success: true,
      data: newsletter,
    };
  } catch (error) {
    if (error.status !== 404) {
      logger.error('Error fetching newsletter:', error.message);
    }
    throw error;
  }
};

module.exports = {
  generateNewsletter,
  getNewsletters,
  getNewsletterById,
  callPythonAgents,
};
