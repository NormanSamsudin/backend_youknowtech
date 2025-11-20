const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'YouKnowTech Auth API',
      version: '1.0.0',
      description: 'API documentation for authentication endpoints',
    },
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        },
      },
    },
    servers: [
      {
        url: 'https://api.youknowtech.duckdns.org',
      },
      {
        url: 'http://localhost:4000',
      },
    ],
  },
  apis: ['./routes/*.js', './modules/**/*.js'], // Scan route and module files for annotations
};

const swaggerSpec = swaggerJsdoc(options);

module.exports = (app) => {
  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
};
