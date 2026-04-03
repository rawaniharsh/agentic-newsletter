#!/usr/bin/env node

/**
 * Database Seeding Script
 * Creates sample newsletters and users
 */

const mongoose = require('mongoose');
require('dotenv').config();

const { Newsletter, User } = require('../db/models');

const seedDatabase = async () => {
  try {
    console.log('🌱 Starting database seeding...');

    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/agentic-ai');
    console.log('✓ Connected to MongoDB');

    // Clear existing data (optional)
    // await Newsletter.deleteMany({});
    // await User.deleteMany({});

    // Create sample newsletters
    const sampleNewsletters = [
      {
        title: 'Weekly AI & ML Newsletter - March 23, 2024',
        content: 'This week in AI and Machine Learning...',
        markdown: '# Weekly AI & ML Newsletter\n\n## Key Updates\n- GPT-4 improvements\n- New ML frameworks\n- AI safety research',
        topics: ['AI', 'Machine Learning'],
        status: 'published',
        sources: [
          {
            title: 'Latest GPT-4 Updates',
            link: 'https://example.com/gpt4',
            source: 'OpenAI Blog',
            quality_score: 0.95,
          },
        ],
      },
      {
        title: 'Web Development Digest - March 23, 2024',
        content: 'Latest in web development trends...',
        markdown: '# Web Development Weekly\n\n## Key Updates\n- React 18.3 release\n- Next.js 14 features\n- Web performance tips',
        topics: ['Web Development'],
        status: 'published',
        sources: [
          {
            title: 'React 18.3 Released',
            link: 'https://example.com/react',
            source: 'React Blog',
            quality_score: 0.9,
          },
        ],
      },
    ];

    const newsletters = await Newsletter.insertMany(sampleNewsletters);
    console.log(`✓ Created ${newsletters.length} sample newsletters`);

    // Create sample user
    const sampleUser = {
      email: 'user@example.com',
      username: 'sampleuser',
      password: 'hashedpassword123',
      firstName: 'Sample',
      lastName: 'User',
      preferences: {
        topics: ['AI', 'Machine Learning', 'Web Development'],
        frequency: 'weekly',
        notifyViaEmail: true,
      },
      subscriptionStatus: 'active',
      isVerified: true,
    };

    const user = await User.create(sampleUser);
    console.log(`✓ Created sample user: ${user.email}`);

    console.log('\n✅ Database seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding error:', error.message);
    process.exit(1);
  }
};

seedDatabase();
