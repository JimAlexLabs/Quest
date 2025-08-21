import AdminJS from 'adminjs';
import AdminJSExpress from '@adminjs/express';
import { Database, Resource } from '@adminjs/prisma';
import { config } from './index';
import { prisma } from './database';

// Register the adapter
AdminJS.registerAdapter({ Database, Resource });

// Define admin resources
const adminJs = new AdminJS({
  databases: [prisma],
  rootPath: '/admin',
  branding: {
    companyName: 'Fiberix ISP Management',
    logo: false,
    softwareBrothers: false,
  },
  dashboard: {
    component: AdminJS.bundle('./components/dashboard'),
  },
  resources: [
    {
      resource: { model: prisma.user, client: prisma },
      options: {
        navigation: { name: 'User Management' },
        properties: {
          password: { isVisible: false },
          passwordResetToken: { isVisible: false },
          emailVerificationToken: { isVisible: false },
        },
      },
    },
    {
      resource: { model: prisma.customer, client: prisma },
      options: {
        navigation: { name: 'Customer Management' },
        properties: {
          customerId: { isTitle: true },
          contactName: { isRequired: true },
          email: { isRequired: true },
        },
      },
    },
    {
      resource: { model: prisma.device, client: prisma },
      options: {
        navigation: { name: 'Device Management' },
        properties: {
          hostname: { isTitle: true },
          deviceType: { availableValues: ['ROUTER', 'SWITCH', 'ACCESS_POINT', 'CPE', 'OTHER'] },
          status: { availableValues: ['ONLINE', 'OFFLINE', 'PROVISIONING', 'MAINTENANCE', 'SUSPENDED'] },
        },
      },
    },
    {
      resource: { model: prisma.invoice, client: prisma },
      options: {
        navigation: { name: 'Billing' },
        properties: {
          invoiceNumber: { isTitle: true },
          status: { availableValues: ['DRAFT', 'SENT', 'PAID', 'UNPAID', 'OVERDUE', 'CANCELLED', 'REFUNDED'] },
        },
      },
    },
    {
      resource: { model: prisma.payment, client: prisma },
      options: {
        navigation: { name: 'Billing' },
        properties: {
          paymentNumber: { isTitle: true },
          paymentMethod: { availableValues: ['MPESA', 'BANK_TRANSFER', 'CASH', 'CARD', 'PAYPAL', 'STRIPE'] },
          status: { availableValues: ['PENDING', 'PROCESSING', 'COMPLETED', 'FAILED', 'CANCELLED', 'REFUNDED'] },
        },
      },
    },
    {
      resource: { model: prisma.ticket, client: prisma },
      options: {
        navigation: { name: 'Support' },
        properties: {
          ticketNumber: { isTitle: true },
          category: { availableValues: ['TECHNICAL', 'BILLING', 'SERVICE_REQUEST', 'COMPLAINT', 'FEATURE_REQUEST', 'GENERAL', 'NETWORK', 'EQUIPMENT'] },
          priority: { availableValues: ['LOW', 'MEDIUM', 'HIGH', 'URGENT', 'CRITICAL'] },
          status: { availableValues: ['OPEN', 'IN_PROGRESS', 'WAITING_CUSTOMER', 'WAITING_THIRD_PARTY', 'RESOLVED', 'CLOSED', 'CANCELLED'] },
        },
      },
    },
    {
      resource: { model: prisma.task, client: prisma },
      options: {
        navigation: { name: 'Field Operations' },
        properties: {
          title: { isTitle: true },
          taskType: { availableValues: ['INSTALLATION', 'MAINTENANCE', 'REPAIR', 'UPGRADE', 'INSPECTION', 'CUSTOMER_VISIT', 'NETWORK_SURVEY', 'OTHER'] },
          priority: { availableValues: ['LOW', 'MEDIUM', 'HIGH', 'URGENT'] },
          status: { availableValues: ['PENDING', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED', 'ON_HOLD'] },
        },
      },
    },
    {
      resource: { model: prisma.inventoryItem, client: prisma },
      options: {
        navigation: { name: 'Inventory' },
        properties: {
          sku: { isTitle: true },
          status: { availableValues: ['active', 'inactive'] },
        },
      },
    },
  ],
});

// Build and use a router
const router = AdminJSExpress.buildAuthenticatedRouter(
  adminJs,
  {
    authenticate: async (email, password) => {
      if (email === config.admin.email && password === config.admin.password) {
        return { email: config.admin.email, role: 'admin' };
      }
      return null;
    },
    cookieName: 'adminjs',
    cookiePassword: config.admin.cookieSecret,
  },
  null,
  {
    resave: false,
    saveUninitialized: true,
  }
);

export { adminJs, router };
