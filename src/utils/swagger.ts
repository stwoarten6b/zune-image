import swaggerJSDoc from 'swagger-jsdoc';
import * as swaggerUi from 'swagger-ui-express';

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Reale APIs',
      version: '1.0.0',
      description: 'API documentation for Reale Project backend end-points',
    },
  },
  apis: ['./src/controllers/*.ts'], // Path to your controller files
};

const specs = swaggerJSDoc(options);

// eslint-disable-next-line import/no-default-export
export default (app: any) => {
  app.use('/api-docs', swaggerUi.serveFiles(specs), swaggerUi.setup(specs));
};
