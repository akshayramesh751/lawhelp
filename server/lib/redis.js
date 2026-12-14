const path = require('path');
const dotenv = require('dotenv');
const { Redis } = require('@upstash/redis');

dotenv.config({ path: path.resolve(__dirname, '../.env') });

// Initialize Upstash Redis client from UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN
const redis = Redis.fromEnv();

module.exports = { redis };
