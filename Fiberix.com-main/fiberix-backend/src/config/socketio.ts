import { Server as SocketIOServer } from 'socket.io';
import { Server as HTTPServer } from 'http';
import { config } from './index';

let io: SocketIOServer;

export function initializeSocketIO(server: HTTPServer) {
  io = new SocketIOServer(server, {
    cors: {
      origin: config.corsOrigin,
      methods: ['GET', 'POST'],
      credentials: true,
    },
    transports: ['websocket', 'polling'],
  });

  io.on('connection', (socket) => {
    console.log(`Client connected: ${socket.id}`);

    // Join room for device updates
    socket.on('join-device', (deviceId: string) => {
      socket.join(`device-${deviceId}`);
      console.log(`Client ${socket.id} joined device room: ${deviceId}`);
    });

    // Join room for customer updates
    socket.on('join-customer', (customerId: string) => {
      socket.join(`customer-${customerId}`);
      console.log(`Client ${socket.id} joined customer room: ${customerId}`);
    });

    // Join room for payment updates
    socket.on('join-payment', (paymentId: string) => {
      socket.join(`payment-${paymentId}`);
      console.log(`Client ${socket.id} joined payment room: ${paymentId}`);
    });

    // Join room for ticket updates
    socket.on('join-ticket', (ticketId: string) => {
      socket.join(`ticket-${ticketId}`);
      console.log(`Client ${socket.id} joined ticket room: ${ticketId}`);
    });

    // Handle device commands
    socket.on('device-command', (data) => {
      console.log('Device command received:', data);
      // Process device command
      socket.emit('device-command-response', {
        success: true,
        message: 'Command processed successfully',
        data,
      });
    });

    // Handle payment status updates
    socket.on('payment-status', (data) => {
      console.log('Payment status update:', data);
      socket.broadcast.to(`payment-${data.paymentId}`).emit('payment-updated', data);
    });

    // Handle ticket updates
    socket.on('ticket-update', (data) => {
      console.log('Ticket update:', data);
      socket.broadcast.to(`ticket-${data.ticketId}`).emit('ticket-updated', data);
    });

    socket.on('disconnect', () => {
      console.log(`Client disconnected: ${socket.id}`);
    });
  });

  console.log('Socket.IO initialized');
}

// Export socket instance for use in other modules
export function getSocketIO() {
  return io;
}

// Helper functions for emitting events
export const socketEvents = {
  // Device events
  emitDeviceUpdate: (deviceId: string, data: any) => {
    io?.to(`device-${deviceId}`).emit('device:update', data);
  },

  emitDeviceStatus: (deviceId: string, status: string) => {
    io?.to(`device-${deviceId}`).emit('device:status', { deviceId, status });
  },

  // Payment events
  emitPaymentReceived: (paymentId: string, data: any) => {
    io?.to(`payment-${paymentId}`).emit('payment:received', data);
  },

  emitPaymentFailed: (paymentId: string, error: any) => {
    io?.to(`payment-${paymentId}`).emit('payment:failed', error);
  },

  // Ticket events
  emitTicketCreated: (ticketId: string, data: any) => {
    io?.emit('ticket:created', data);
  },

  emitTicketUpdated: (ticketId: string, data: any) => {
    io?.to(`ticket-${ticketId}`).emit('ticket:updated', data);
  },

  // Notification events
  emitNotification: (userId: string, notification: any) => {
    io?.to(`user-${userId}`).emit('notification:new', notification);
  },

  // System events
  emitSystemAlert: (alert: any) => {
    io?.emit('system:alert', alert);
  },

  emitMaintenance: (maintenance: any) => {
    io?.emit('maintenance:scheduled', maintenance);
  },
};
