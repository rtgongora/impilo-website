import swaggerJsdoc from 'swagger-jsdoc';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Impilo Community of Practice API',
      version: '1.0.0',
      description: 'API documentation for Impilo Community of Practice signup submissions and admin management',
      contact: {
        name: 'MoHCC',
        email: 'pr@mohcc.gov.zw',
      },
    },
    servers: [
      {
        url: 'http://localhost:3001',
        description: 'Development server',
      },
      {
        url: 'https://api.impilo.mohcc.gov.zw',
        description: 'Production server',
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
      schemas: {
        Submission: {
          type: 'object',
          required: ['fullName', 'email', 'phone', 'organization', 'position', 'membershipCategory', 'areasOfInterest'],
          properties: {
            id: {
              type: 'integer',
              description: 'Submission ID',
            },
            fullName: {
              type: 'string',
              description: 'Full name of the applicant',
            },
            email: {
              type: 'string',
              format: 'email',
              description: 'Email address',
            },
            phone: {
              type: 'string',
              description: 'Phone number',
            },
            organization: {
              type: 'string',
              description: 'Organization or institution',
            },
            position: {
              type: 'string',
              description: 'Position or title',
            },
            membershipCategory: {
              type: 'string',
              enum: ['academic', 'government', 'implementing', 'individual', 'enduser'],
              description: 'Membership category',
            },
            areasOfInterest: {
              type: 'string',
              description: 'Areas of interest',
            },
            submittedAt: {
              type: 'string',
              format: 'date-time',
              description: 'Submission timestamp',
            },
          },
        },
        AdminUser: {
          type: 'object',
          properties: {
            id: {
              type: 'integer',
            },
            email: {
              type: 'string',
              format: 'email',
            },
            createdAt: {
              type: 'string',
              format: 'date-time',
            },
            lastLogin: {
              type: 'string',
              format: 'date-time',
            },
          },
        },
        WhitelistedEmail: {
          type: 'object',
          properties: {
            id: {
              type: 'integer',
            },
            email: {
              type: 'string',
              format: 'email',
            },
            addedAt: {
              type: 'string',
              format: 'date-time',
            },
            addedBy: {
              type: 'string',
            },
          },
        },
        Error: {
          type: 'object',
          properties: {
            error: {
              type: 'string',
              description: 'Error message',
            },
          },
        },
        LoginRequest: {
          type: 'object',
          required: ['email', 'password'],
          properties: {
            email: {
              type: 'string',
              format: 'email',
            },
            password: {
              type: 'string',
              format: 'password',
            },
          },
        },
        LoginResponse: {
          type: 'object',
          properties: {
            message: {
              type: 'string',
            },
            token: {
              type: 'string',
            },
            user: {
              $ref: '#/components/schemas/AdminUser',
            },
          },
        },
        PaginatedSubmissions: {
          type: 'object',
          properties: {
            submissions: {
              type: 'array',
              items: {
                $ref: '#/components/schemas/Submission',
              },
            },
            pagination: {
              type: 'object',
              properties: {
                page: {
                  type: 'integer',
                },
                limit: {
                  type: 'integer',
                },
                total: {
                  type: 'integer',
                },
                totalPages: {
                  type: 'integer',
                },
              },
            },
          },
        },
      },
    },
    tags: [
      {
        name: 'Public',
        description: 'Public endpoints (no authentication required)',
      },
      {
        name: 'Authentication',
        description: 'Authentication endpoints',
      },
      {
        name: 'Submissions',
        description: 'Submission management (admin only)',
      },
      {
        name: 'Admin',
        description: 'Admin management endpoints',
      },
    ],
  },
  apis: [
    join(__dirname, '../routes/*.js'),
    join(__dirname, '../index.js'),
  ],
};

export const swaggerSpec = swaggerJsdoc(options);

