#!/usr/bin/env node

/**
 * Manual Newsletter Generation Script
 * Usage: node generateNewsletter.js --topics "AI,ML,Web Dev"
 */

const { PythonShell } = require('python-shell');
const path = require('path');

require('dotenv').config();

const pythonPath = path.join(__dirname, '../agents/src/main.py');

// Parse command line arguments
const args = process.argv.slice(2);
const topicsArg = args.find((arg) => arg.startsWith('--topics'));
const topicsValue = topicsArg ? topicsArg.split('=')[1] : 'AI,Machine Learning,Web Development';
const topics = topicsValue ? topicsValue.split(',').map((t) => t.trim()) : [];

console.log('🚀 Starting manual newsletter generation...');
console.log(`📌 Topics: ${topics.join(', ')}`);

const options = {
  mode: 'json',
  pythonPath: 'python3',
  args: [JSON.stringify({ topics })],
  scriptPath: path.dirname(pythonPath),
};

PythonShell.run('main.py', options, (err, results) => {
  if (err) {
    console.error('❌ Error:', err);
    process.exit(1);
  }

  try {
    const result = results && results.length > 0
      ? (typeof results[0] === 'string' ? JSON.parse(results[0]) : results[0])
      : null;

    if (result && result.success) {
      console.log('✅ Newsletter generated successfully!');
      console.log(`📰 Title: ${result.title}`);
      console.log(`📚 Sources: ${result.sources?.length || 0} articles`);
      console.log('\n📄 Content Preview:');
      console.log(result.markdown.substring(0, 500) + '...\n');
    } else {
      console.error('❌ Generation failed:', result?.error || 'Unknown error');
      process.exit(1);
    }
  } catch (parseErr) {
    console.error('❌ Failed to parse response:', parseErr);
    process.exit(1);
  }
});
