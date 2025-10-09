// scripts/test-db-connection.js
// Simple script to test MongoDB connection using mongoose.
// Usage (PowerShell):
//   $env:MONGODB_URI = "your_uri"; node .\scripts\test-db-connection.js
// or create a .env file in project root with MONGODB_URI=your_uri

const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');

function loadEnvFromDotenv() {
  const envPath = path.resolve(process.cwd(), '.env');
  if (!fs.existsSync(envPath)) return {};
  const content = fs.readFileSync(envPath, 'utf8');
  const lines = content.split(/\r?\n/);
  const env = {};
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const idx = trimmed.indexOf('=');
    if (idx === -1) continue;
    const key = trimmed.slice(0, idx).trim();
    let val = trimmed.slice(idx + 1).trim();
    // remove optional surrounding quotes
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    env[key] = val;
  }
  return env;
}

async function testConnection() {
  const env = loadEnvFromDotenv();
  const MONGODB_URI = process.env.MONGODB_URI || env.MONGODB_URI;

  if (!MONGODB_URI) {
    console.error('Error: MONGODB_URI not set. Set it in environment or in a .env file at project root.');
    process.exitCode = 2;
    return;
  }

  console.log('Connecting to MongoDB...');
  const start = Date.now();

  // set short connectTimeoutMS to fail fast if network unreachable
  const opts = { connectTimeoutMS: 10000, serverSelectionTimeoutMS: 10000 };

  try {
    await mongoose.connect(MONGODB_URI, opts);
    const took = Date.now() - start;
    console.log(`✅ Connected to MongoDB in ${took}ms`);
    // Optional: show the connection ready state
    console.log('Mongoose connection readyState =', mongoose.connection.readyState);
    await mongoose.disconnect();
    console.log('Disconnected.');
    process.exitCode = 0;
  } catch (err) {
    console.error('❌ Failed to connect to MongoDB:');
    console.error(err && err.message ? err.message : err);
    process.exitCode = 1;
  }
}

if (require.main === module) {
  testConnection();
}

module.exports = { testConnection };
