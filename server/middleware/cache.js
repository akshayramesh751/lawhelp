const { redis } = require('../lib/redis');

// Middleware to cache GET requests using Upstash Redis
const cacheMiddleware = async (req, res, next) => {
  // Only cache GET requests
  if (req.method !== 'GET') {
    return next();
  }

  if (!process.env.UPSTASH_REDIS_REST_URL || !process.env.UPSTASH_REDIS_REST_TOKEN) {
    return next();
  }

  // Create a unique key based on the URL and query parameters
  const key = `cache:${req.originalUrl}`;

  try {
    const cachedData = await redis.get(key);
    if (cachedData !== null && cachedData !== undefined) {
      console.log(`[REDIS] CACHE HIT: ${key}`);
      return res.json(cachedData);
    }

    console.log(`[REDIS] CACHE MISS: ${key}`);

    // Wrap res.json to store successful responses in Redis before sending
    const originalJson = res.json.bind(res);
    res.json = (body) => {
      if (res.statusCode >= 200 && res.statusCode < 300) {
        // Cache the response for 3600 seconds (1 hour); @upstash/redis handles JSON serialization automatically
        redis.set(key, body, { ex: 3600 })
          .catch((err) => console.error('Redis Set Error:', err));
      }
      return originalJson(body);
    };

    next();
  } catch (err) {
    console.error('Redis Get Error:', err);
    next(); // Continue on error
  }
};

module.exports = cacheMiddleware;
