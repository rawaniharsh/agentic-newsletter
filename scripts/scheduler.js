#!/usr/bin/env node

/**
 * Cron Job Scheduler - Runs Python agents via Node.js
 * Can be used as a standalone scheduler or integrated with the Express server
 */

const cron = require('node-cron');
const { PythonShell } = require('python-shell');
const path = require('path');
const fs = require('fs');
const { logger } = require('./src/config/logger');

require('dotenv').config();

class NewsletterScheduler {
  constructor() {
    this.pythonPath = path.join(__dirname, '../agents/src/main.py');
    this.logDir = path.join(__dirname, '../logs');
  }

  async runNewsletterGeneration(topics = []) {
    return new Promise((resolve, reject) => {
      const logFile = path.join(
        this.logDir,
        `newsletter_${new Date().toISOString().split('T')[0]}.log`
      );

      const options = {
        mode: 'json',
        pythonPath: 'python3',
        args: [JSON.stringify({ topics })],
        scriptPath: path.dirname(this.pythonPath),
        stderrParser: (line) => {
          logger.error(`[Python] ${line}`);
        },
      };

      logger.info(`Starting newsletter generation with topics: ${topics.join(', ')}`);

      PythonShell.run('main.py', options, (err, results) => {
        if (err) {
          logger.error('Python script error:', err);
          reject(err);
          return;
        }

        try {
          const result = results && results.length > 0
            ? (typeof results[0] === 'string' ? JSON.parse(results[0]) : results[0])
            : null;

          if (result && result.success) {
            logger.info('Newsletter generated successfully', {
              title: result.title,
              sources: result.sources?.length || 0,
            });
            resolve(result);
          } else {
            const error = new Error(result?.error || 'Unknown error during generation');
            reject(error);
          }
        } catch (parseErr) {
          logger.error('Failed to parse Python response:', parseErr);
          reject(parseErr);
        }
      });
    });
  }

  startScheduler() {
    const scheduleTime = process.env.SCHEDULER_TIME || '08:00';
    const [hour, minute] = scheduleTime.split(':').map(Number);
    const cronExpression = `${minute} ${hour} * * *`;
    const topics = (process.env.RESEARCH_TOPICS || 'AI,Machine Learning,Web Development').split(',');

    logger.info(`Newsletter Scheduler started`);
    logger.info(`Scheduled time: ${scheduleTime} (${cronExpression})`);
    logger.info(`Topics: ${topics.join(', ')}`);

    // Schedule daily job
    const job = cron.schedule(cronExpression, async () => {
      logger.info('='.repeat(50));
      logger.info('SCHEDULED NEWSLETTER GENERATION STARTED');
      logger.info('='.repeat(50));

      try {
        await this.runNewsletterGeneration(topics);
        logger.info('Newsletter generation completed successfully');
      } catch (error) {
        logger.error('Newsletter generation failed:', error.message);
      }

      logger.info('='.repeat(50));
    });

    // Handle graceful shutdown
    process.on('SIGINT', () => {
      logger.info('Stopping scheduler...');
      job.stop();
      process.exit(0);
    });

    logger.info('Newsletter Scheduler is running and waiting for scheduled time...');
  }
}

// Run standalone scheduler
if (require.main === module) {
  const scheduler = new NewsletterScheduler();
  scheduler.startScheduler();
}

module.exports = NewsletterScheduler;
