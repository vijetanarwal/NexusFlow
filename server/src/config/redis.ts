import IORedis from 'ioredis';

// Shared Redis connection for BullMQ queues + workers.
// BullMQ requires maxRetriesPerRequest: null on this connection.
const connection = new IORedis(process.env.REDIS_URL || 'redis://localhost:6379', {
  maxRetriesPerRequest: null,
});

export default connection;