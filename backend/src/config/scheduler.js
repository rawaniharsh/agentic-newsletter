/**
 * Task Scheduler Configuration using node-cron
 */

const cron = require('node-cron');
const { logger } = require('./logger');
const { generateNewsletter } = require('../services/newsletterService');

let scheduledJobs = [];

const initializeScheduler = () => {
  try {
    // Parse the scheduled time (format: HH:mm)
    const scheduleTime = process.env.SCHEDULER_TIME || '08:00';
    const [hour, minute] = scheduleTime.split(':').map(Number);

    // Cron expression: minute hour * * * (daily at specified time)
    const cronExpression = `${minute} ${hour} * * *`;

    logger.info(`Scheduling daily newsletter generation at ${scheduleTime} (${cronExpression})`);

    // Schedule the daily newsletter generation
    const dailyJob = cron.schedule(cronExpression, async () => {
      logger.info('Starting scheduled newsletter generation...');
      try {
        const result = await generateNewsletter({
          topics: process.env.RESEARCH_TOPICS?.split(',') || [],
          scheduled: true,
        });
        logger.info('Scheduled newsletter generated successfully:', result);
      } catch (error) {
        logger.error('Error during scheduled newsletter generation:', error);
      }
    });

    scheduledJobs.push({ name: 'daily-newsletter', job: dailyJob });

    logger.info('✓ Scheduler initialized successfully');
  } catch (error) {
    logger.error('Failed to initialize scheduler:', error);
  }
};

const stopScheduler = () => {
  scheduledJobs.forEach(({ name, job }) => {
    job.stop();
    logger.info(`Stopped scheduled job: ${name}`);
  });
  scheduledJobs = [];
};

const getScheduledJobs = () => {
  return scheduledJobs;
};

module.exports = {
  initializeScheduler,
  stopScheduler,
  getScheduledJobs,
};
