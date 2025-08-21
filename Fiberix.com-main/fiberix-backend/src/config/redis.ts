import Redis from 'ioredis';
import { config } from './index';

// Create Redis client for caching
export const redis = new Redis({
  host: config.redis.host,
  port: config.redis.port,
  password: config.redis.password,
  db: config.redis.db,
  retryDelayOnFailover: 100,
  maxRetriesPerRequest: 3,
  lazyConnect: true,
});

// Create Redis client for BullMQ
export const queueRedis = new Redis({
  host: config.redis.host,
  port: config.redis.port,
  password: config.redis.password,
  db: config.redis.db + 1, // Use different DB for queues
  retryDelayOnFailover: 100,
  maxRetriesPerRequest: 3,
  lazyConnect: true,
});

// Initialize Redis connection
export async function initializeRedis() {
  try {
    // Test Redis connection
    await redis.ping();
    await queueRedis.ping();
    console.log('✅ Redis connected successfully');
    
  } catch (error) {
    console.error('❌ Redis connection failed:', error);
    throw error;
  }
}

// Graceful Redis shutdown
export async function closeRedis() {
  try {
    await redis.quit();
    await queueRedis.quit();
    console.log('✅ Redis connections closed');
  } catch (error) {
    console.error('❌ Error closing Redis connections:', error);
  }
}

// Redis health check
export async function checkRedisHealth() {
  try {
    await redis.ping();
    await queueRedis.ping();
    return true;
  } catch (error) {
    console.error('❌ Redis health check failed:', error);
    return false;
  }
}

// Cache helper functions
export const cache = {
  // Set cache with TTL
  async set(key: string, value: any, ttl: number = 3600) {
    try {
      const serializedValue = JSON.stringify(value);
      await redis.setex(key, ttl, serializedValue);
      return true;
    } catch (error) {
      console.error('Cache set error:', error);
      return false;
    }
  },

  // Get cache value
  async get(key: string) {
    try {
      const value = await redis.get(key);
      return value ? JSON.parse(value) : null;
    } catch (error) {
      console.error('Cache get error:', error);
      return null;
    }
  },

  // Delete cache key
  async del(key: string) {
    try {
      await redis.del(key);
      return true;
    } catch (error) {
      console.error('Cache delete error:', error);
      return false;
    }
  },

  // Clear all cache
  async clear() {
    try {
      await redis.flushdb();
      return true;
    } catch (error) {
      console.error('Cache clear error:', error);
      return false;
    }
  },

  // Get cache keys by pattern
  async keys(pattern: string) {
    try {
      return await redis.keys(pattern);
    } catch (error) {
      console.error('Cache keys error:', error);
      return [];
    }
  },
};

// Export default redis instance
export default redis;
