import swaggerJsdoc from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';
import { Express } from 'express';
import { config } from './index';

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: config.development.swaggerTitle,
      version: config.development.swaggerVersion,
      description: config.development.swaggerDescription,
      contact: {
        name: 'Fiberix Support',
        email: 'support@fiberixconnect.com',
      },
    },
    servers: [
      {
        url: `http://localhost:${config.port}/api/v1`,
        description: 'Development server',
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        },
      },
    },
    security: [
      {
        bearerAuth: [],
      },
    ],
  },
  apis: ['./src/modules/**/*.ts', './src/routes/**/*.ts'],
};

const specs = swaggerJsdoc(options);

export function initializeSwagger(app: Express) {
  if (config.development.enableSwagger) {
    app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(specs, {
      customCss: '.swagger-ui .topbar { display: none }',
      customSiteTitle: 'Fiberix API Documentation',
    }));
  }
}
