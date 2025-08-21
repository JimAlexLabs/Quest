import { PrismaClient } from '@prisma/client';
import { config } from '../config';

// Create Prisma client instance
export const prisma = new PrismaClient({
  log: config.nodeEnv === 'development' ? ['query', 'info', 'warn', 'error'] : ['error'],
  datasources: {
    db: {
      url: config.database.url,
    },
  },
}); 