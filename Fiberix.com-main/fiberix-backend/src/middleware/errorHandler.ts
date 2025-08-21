import { Request, Response, NextFunction } from 'express';
import { config } from '../config';
import { prisma } from '../config/database';

// Custom error class
export class AppError extends Error {
  public statusCode: number;
  public isOperational: boolean;

  constructor(message: string, statusCode: number = 500, isOperational: boolean = true) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = isOperational;

    Error.captureStackTrace(this, this.constructor);
  }
}

// Error response interface
interface ErrorResponse {
  error: string;
  message: string;
  statusCode: number;
  timestamp: string;
  path: string;
  method: string;
  stack?: string;
  details?: any;
}

// Create error response
function createErrorResponse(
  error: Error | AppError,
  req: Request,
  statusCode: number = 500
): ErrorResponse {
  const response: ErrorResponse = {
    error: error.name || 'InternalServerError',
    message: error.message || 'Something went wrong',
    statusCode,
    timestamp: new Date().toISOString(),
    path: req.path,
    method: req.method,
  };

  // Include stack trace in development
  if (config.nodeEnv === 'development') {
    response.stack = error.stack;
  }

  // Include additional details for AppError
  if (error instanceof AppError && (error as any).details) {
    response.details = (error as any).details;
  }

  return response;
}

// 404 Not Found handler
export const notFoundHandler = (req: Request, res: Response) => {
  const error = new AppError(`Route ${req.originalUrl} not found`, 404);
  const response = createErrorResponse(error, req, 404);
  
  res.status(404).json(response);
};

// Global error handler
export const errorHandler = (
  error: Error | AppError,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  let statusCode = 500;
  let message = 'Internal Server Error';

  // Handle AppError instances
  if (error instanceof AppError) {
    statusCode = error.statusCode;
    message = error.message;
  }
  // Handle Prisma errors
  else if (error.name === 'PrismaClientKnownRequestError') {
    const prismaError = error as any;
    
    switch (prismaError.code) {
      case 'P2002':
        statusCode = 409;
        message = 'Duplicate entry found';
        break;
      case 'P2025':
        statusCode = 404;
        message = 'Record not found';
        break;
      case 'P2003':
        statusCode = 400;
        message = 'Foreign key constraint failed';
        break;
      default:
        statusCode = 400;
        message = 'Database operation failed';
    }
  }
  // Handle validation errors
  else if (error.name === 'ValidationError') {
    statusCode = 400;
    message = 'Validation failed';
  }
  // Handle JWT errors
  else if (error.name === 'JsonWebTokenError') {
    statusCode = 401;
    message = 'Invalid token';
  }
  else if (error.name === 'TokenExpiredError') {
    statusCode = 401;
    message = 'Token expired';
  }
  // Handle rate limit errors
  else if (error.name === 'TooManyRequestsError') {
    statusCode = 429;
    message = 'Too many requests';
  }
  // Handle file upload errors
  else if (error.name === 'MulterError') {
    statusCode = 400;
    message = 'File upload error';
  }
  // Handle network errors
  else if (error.name === 'NetworkError' || error.message.includes('ECONNREFUSED')) {
    statusCode = 503;
    message = 'Service temporarily unavailable';
  }

  // Create error response
  const response = createErrorResponse(error, req, statusCode);

  // Log error
  console.error(`[${new Date().toISOString()}] ${req.method} ${req.path} - ${statusCode}: ${message}`);
  
  if (config.nodeEnv === 'development') {
    console.error('Error stack:', error.stack);
  }

  // Send error response
  res.status(statusCode).json(response);
};

// Async error wrapper
export const asyncHandler = (fn: Function) => {
  return (req: Request, res: Response, next: NextFunction) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};

// Database error handler
export const handleDatabaseError = (error: any) => {
  if (error.code === 'P2002') {
    throw new AppError('Duplicate entry found', 409);
  }
  if (error.code === 'P2025') {
    throw new AppError('Record not found', 404);
  }
  if (error.code === 'P2003') {
    throw new AppError('Foreign key constraint failed', 400);
  }
  throw new AppError('Database operation failed', 500);
};

// Validation error handler
export const handleValidationError = (error: any) => {
  const messages = error.details?.map((detail: any) => detail.message) || [error.message];
  const appError = new AppError('Validation failed', 400);
  (appError as any).details = messages;
  throw appError;
};

// Authentication error handler
export const handleAuthError = (error: any) => {
  if (error.name === 'JsonWebTokenError') {
    throw new AppError('Invalid token', 401);
  }
  if (error.name === 'TokenExpiredError') {
    throw new AppError('Token expired', 401);
  }
  throw new AppError('Authentication failed', 401);
};

// Permission error handler
export const handlePermissionError = (error: any) => {
  throw new AppError('Insufficient permissions', 403);
};

// Resource not found error handler
export const handleNotFoundError = (resource: string = 'Resource') => {
  throw new AppError(`${resource} not found`, 404);
};

// Business logic error handler
export const handleBusinessError = (message: string, statusCode: number = 400) => {
  throw new AppError(message, statusCode);
};

// Export error utilities
export default {
  AppError,
  notFoundHandler,
  errorHandler,
  asyncHandler,
  handleDatabaseError,
  handleValidationError,
  handleAuthError,
  handlePermissionError,
  handleNotFoundError,
  handleBusinessError,
};
