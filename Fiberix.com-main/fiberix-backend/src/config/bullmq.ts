import { Queue, Worker, QueueScheduler, Job } from 'bullmq';
import { queueRedis } from './redis';
import { config } from './index';

// Queue names
export const QUEUE_NAMES = {
  BILLING: 'billing',
  EMAIL: 'email',
  SMS: 'sms',
  DEVICE_MONITORING: 'device-monitoring',
  INVOICE_GENERATION: 'invoice-generation',
  PAYMENT_PROCESSING: 'payment-processing',
  NOTIFICATIONS: 'notifications',
  REPORTS: 'reports',
  PROVISIONING: 'provisioning',
} as const;

// Queue instances
export const queues = {
  billing: new Queue(QUEUE_NAMES.BILLING, {
    connection: queueRedis,
    defaultJobOptions: {
      removeOnComplete: 100,
      removeOnFail: 50,
    },
  }),
  
  email: new Queue(QUEUE_NAMES.EMAIL, {
    connection: queueRedis,
    defaultJobOptions: {
      removeOnComplete: 100,
      removeOnFail: 50,
    },
  }),
  
  sms: new Queue(QUEUE_NAMES.SMS, {
    connection: queueRedis,
    defaultJobOptions: {
      removeOnComplete: 100,
      removeOnFail: 50,
    },
  }),
  
  deviceMonitoring: new Queue(QUEUE_NAMES.DEVICE_MONITORING, {
    connection: queueRedis,
    defaultJobOptions: {
      removeOnComplete: 100,
      removeOnFail: 50,
    },
  }),
  
  invoiceGeneration: new Queue(QUEUE_NAMES.INVOICE_GENERATION, {
    connection: queueRedis,
    defaultJobOptions: {
      removeOnComplete: 100,
      removeOnFail: 50,
    },
  }),
  
  paymentProcessing: new Queue(QUEUE_NAMES.PAYMENT_PROCESSING, {
    connection: queueRedis,
    defaultJobOptions: {
      removeOnComplete: 100,
      removeOnFail: 50,
    },
  }),
  
  notifications: new Queue(QUEUE_NAMES.NOTIFICATIONS, {
    connection: queueRedis,
    defaultJobOptions: {
      removeOnComplete: 100,
      removeOnFail: 50,
    },
  }),
  
  reports: new Queue(QUEUE_NAMES.REPORTS, {
    connection: queueRedis,
    defaultJobOptions: {
      removeOnComplete: 100,
      removeOnFail: 50,
    },
  }),
  
  provisioning: new Queue(QUEUE_NAMES.PROVISIONING, {
    connection: queueRedis,
    defaultJobOptions: {
      removeOnComplete: 100,
      removeOnFail: 50,
    },
  }),
};

// Queue schedulers
export const schedulers = {
  billing: new QueueScheduler(QUEUE_NAMES.BILLING, {
    connection: queueRedis,
  }),
  
  deviceMonitoring: new QueueScheduler(QUEUE_NAMES.DEVICE_MONITORING, {
    connection: queueRedis,
  }),
  
  invoiceGeneration: new QueueScheduler(QUEUE_NAMES.INVOICE_GENERATION, {
    connection: queueRedis,
  }),
};

// Job types
export interface BillingJobData {
  type: 'generate_invoices' | 'send_reminders' | 'process_payment';
  customerId?: string;
  invoiceId?: string;
  paymentData?: any;
}

export interface EmailJobData {
  to: string;
  subject: string;
  template: string;
  data: any;
}

export interface SMSJobData {
  to: string;
  message: string;
  template?: string;
  data?: any;
}

export interface DeviceMonitoringJobData {
  deviceId: string;
  action: 'check_status' | 'update_metrics' | 'provision';
}

export interface InvoiceGenerationJobData {
  customerId?: string;
  billingCycle?: string;
  startDate?: string;
  endDate?: string;
  simulate?: boolean;
}

export interface PaymentProcessingJobData {
  paymentId: string;
  gateway: 'mpesa' | 'stripe' | 'paypal';
  data: any;
}

export interface NotificationJobData {
  type: 'email' | 'sms' | 'push';
  userId?: string;
  customerId?: string;
  title: string;
  message: string;
  data?: any;
}

export interface ReportJobData {
  type: 'financial' | 'customer_growth' | 'network_health';
  dateRange: {
    start: string;
    end: string;
  };
  format: 'pdf' | 'excel' | 'json';
}

export interface ProvisioningJobData {
  deviceId: string;
  scriptType: string;
  scriptContent: string;
}

// Initialize BullMQ
export async function initializeBullMQ() {
  try {
    console.log('✅ BullMQ initialized successfully');
    
    // Start schedulers
    await Promise.all([
      schedulers.billing.waitUntilReady(),
      schedulers.deviceMonitoring.waitUntilReady(),
      schedulers.invoiceGeneration.waitUntilReady(),
    ]);
    
    console.log('✅ Queue schedulers started');
    
  } catch (error) {
    console.error('❌ BullMQ initialization failed:', error);
    throw error;
  }
}

// Graceful BullMQ shutdown
export async function closeBullMQ() {
  try {
    // Close all queues
    await Promise.all(
      Object.values(queues).map(queue => queue.close())
    );
    
    // Close all schedulers
    await Promise.all(
      Object.values(schedulers).map(scheduler => scheduler.close())
    );
    
    console.log('✅ BullMQ connections closed');
  } catch (error) {
    console.error('❌ Error closing BullMQ connections:', error);
  }
}

// Queue helper functions
export const queueHelpers = {
  // Add job to queue
  async addJob<T>(
    queueName: keyof typeof queues,
    jobName: string,
    data: T,
    options?: {
      delay?: number;
      priority?: number;
      attempts?: number;
      backoff?: number;
    }
  ) {
    try {
      const queue = queues[queueName];
      const job = await queue.add(jobName, data, {
        delay: options?.delay,
        priority: options?.priority,
        attempts: options?.attempts || 3,
        backoff: options?.backoff || 5000,
      });
      
      console.log(`✅ Job ${jobName} added to ${queueName} queue with ID: ${job.id}`);
      return job;
    } catch (error) {
      console.error(`❌ Error adding job to ${queueName} queue:`, error);
      throw error;
    }
  },

  // Get queue statistics
  async getQueueStats(queueName: keyof typeof queues) {
    try {
      const queue = queues[queueName];
      const [waiting, active, completed, failed] = await Promise.all([
        queue.getWaiting(),
        queue.getActive(),
        queue.getCompleted(),
        queue.getFailed(),
      ]);

      return {
        waiting: waiting.length,
        active: active.length,
        completed: completed.length,
        failed: failed.length,
      };
    } catch (error) {
      console.error(`❌ Error getting queue stats for ${queueName}:`, error);
      return null;
    }
  },

  // Clear queue
  async clearQueue(queueName: keyof typeof queues) {
    try {
      const queue = queues[queueName];
      await queue.obliterate();
      console.log(`✅ Queue ${queueName} cleared`);
    } catch (error) {
      console.error(`❌ Error clearing queue ${queueName}:`, error);
      throw error;
    }
  },

  // Pause queue
  async pauseQueue(queueName: keyof typeof queues) {
    try {
      const queue = queues[queueName];
      await queue.pause();
      console.log(`✅ Queue ${queueName} paused`);
    } catch (error) {
      console.error(`❌ Error pausing queue ${queueName}:`, error);
      throw error;
    }
  },

  // Resume queue
  async resumeQueue(queueName: keyof typeof queues) {
    try {
      const queue = queues[queueName];
      await queue.resume();
      console.log(`✅ Queue ${queueName} resumed`);
    } catch (error) {
      console.error(`❌ Error resuming queue ${queueName}:`, error);
      throw error;
    }
  },
};

// Export default queues
export default queues;
