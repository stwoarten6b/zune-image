import Redis from 'ioredis';

class RedisClient {
  private static subscriber: Redis;

  private static publisher: Redis;

  private static list: Redis;

  // eslint-disable-next-line @typescript-eslint/no-empty-function
  private constructor() {} // Prevent direct construction calls with a private constructor

  public static getInstanceSub(): Redis {
    if (!RedisClient.subscriber) {
      RedisClient.subscriber = new Redis(process.env.REDIS_URL || '');

      RedisClient.subscriber.on('connect', () =>
        console.log('Redis client connected')
      );
      RedisClient.subscriber.on('error', (err) =>
        console.log('Redis client error', err)
      );
    }
    return RedisClient.subscriber;
  }

  public static getInstancePub(): Redis {
    if (!RedisClient.publisher) {
      RedisClient.publisher = new Redis(process.env.REDIS_URL || '');

      RedisClient.publisher.on('connect', () =>
        console.log('Redis client connected')
      );
      RedisClient.publisher.on('error', (err) =>
        console.log('Redis client error', err)
      );
    }
    return RedisClient.publisher;
  }

  public static getInstanceList(): Redis {
    if (!RedisClient.list) {
      RedisClient.list = new Redis(process.env.REDIS_URL || '');

      RedisClient.list.on('connect', () =>
        console.log('Redis client connected')
      );
      RedisClient.list.on('error', (err) =>
        console.log('Redis client error', err)
      );
    }
    return RedisClient.list;
  }
}
// eslint-disable-next-line import/no-default-export
export default RedisClient;
