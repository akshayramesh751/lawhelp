const { redis } = require('../lib/redis');

// Verify Upstash Redis connectivity on startup (REST client is stateless; no persistent TCP socket needed)
const connectRedis = async () => {
  try {
    const pong = await redis.ping();
    console.log(`Connected to Upstash Redis (${pong})`);
  } catch (error) {
    console.error('Initial Upstash Redis check failed:', error);
  }
};

module.exports = {
  redis,
  redisClient: redis,
  connectRedis
};
