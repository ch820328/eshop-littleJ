import { Queue } from 'bullmq';
import { redis } from './redis';

export const productProcessQueue = new Queue('product-processing', {
  connection: redis,
  defaultJobOptions: {
    attempts: 3,
    backoff: {
      type: 'exponential',
      delay: 1000,
    },
  },
});

export const emailQueue = new Queue('email-notifications', {
  connection: redis,
});
