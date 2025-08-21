import { Request, Response, NextFunction } from 'express';
import { config } from '../config';
import { prisma } from '../config/database';

// Request logger middleware
export const requestLogger = (req: Request, res: Response, next: NextFunction) => {
  if (!config.logging.enableRequestLogging) {
    return next();
  }

  const start = Date.now();
  const { method, url, ip, headers } = req;

  // Log request
  console.log(`[${new Date().toISOString()}] ${method} ${url} - ${ip}`);

  // Log response
  res.on('finish', () => {
    const duration = Date.now() - start;
    const { statusCode } = res;
    
    console.log(`[${new Date().toISOString()}] ${method} ${url} - ${statusCode} (${duration}ms)`);
  });

  next();
};

// Audit trail middleware
export const auditTrail = async (req: Request, res: Response, next: NextFunction) => {
  // Skip audit for certain paths
  const skipPaths = ['/healthz', '/api-docs', '/admin'];
  if (skipPaths.some(path => req.path.startsWith(path))) {
    return next();
  }

  const start = Date.now();
  const { method, url, ip, headers, body } = req;
  const userAgent = headers['user-agent'] || 'Unknown';

  // Get user ID from JWT token if available
  let userId: string | null = null;
  try {
    const authHeader = headers.authorization;
    if (authHeader && authHeader.startsWith('Bearer ')) {
      // In a real implementation, you would decode the JWT here
      // For now, we'll just extract a placeholder
      userId = 'user-from-token';
    }
  } catch (error) {
    // Ignore token parsing errors
  }

  // Log response
  res.on('finish', async () => {
    const duration = Date.now() - start;
    const { statusCode } = res;

    // Create audit log entry
    try {
      await prisma.auditLog.create({
        data: {
          userId,
          action: `${method} ${url}`,
          resourceType: req.path.split('/')[2] || 'unknown', // Extract resource type from URL
          resourceId: req.params.id || 'unknown',
          details: JSON.stringify({
            method,
            url,
            statusCode,
            duration,
            ip,
            userAgent,
            body: method !== 'GET' ? body : undefined,
          }),
          ipAddress: ip,
          userAgent,
        },
      });
    } catch (error) {
      console.error('Failed to create audit log:', error);
    }
  });

  next();
};

// Error logger middleware
export const errorLogger = (error: Error, req: Request, res: Response, next: NextFunction) => {
  const { method, url, ip } = req;
  
  console.error(`[${new Date().toISOString()}] ERROR ${method} ${url} - ${ip}`);
  console.error('Error details:', {
    message: error.message,
    stack: error.stack,
    name: error.name,
  });

  next(error);
};

// Performance logger middleware
export const performanceLogger = (req: Request, res: Response, next: NextFunction) => {
  const start = Date.now();
  const { method, url } = req;

  res.on('finish', () => {
    const duration = Date.now() - start;
    
    // Log slow requests
    if (duration > 1000) {
      console.warn(`[${new Date().toISOString()}] SLOW REQUEST ${method} ${url} - ${duration}ms`);
    }
  });

  next();
};
