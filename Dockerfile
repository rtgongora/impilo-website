# Multi-stage Dockerfile for Impilo Website (Frontend + Backend)

# Stage 1: Build Frontend
FROM node:18-alpine AS frontend-builder

WORKDIR /app/frontend

# Copy frontend package files
COPY package*.json ./
COPY vite.config.js ./
COPY tailwind.config.js ./
COPY postcss.config.js ./
COPY eslint.config.js ./

# Install frontend dependencies
RUN npm ci

# Copy frontend source files
COPY index.html ./
COPY public ./public
COPY src ./src

# Build frontend
RUN npm run build

# Stage 2: Build Backend
FROM node:18-alpine AS backend-builder

WORKDIR /app/backend

# Install OpenSSL and other dependencies for Prisma
RUN apk add --no-cache openssl openssl-dev libc6-compat

# Copy backend package files
COPY server/package*.json ./

# Install backend dependencies
RUN npm ci

# Copy Prisma schema
COPY server/prisma ./prisma

# Generate Prisma Client
RUN npx prisma generate

# Stage 3: Production Image
FROM node:18-alpine

WORKDIR /app

# Install OpenSSL and other dependencies
RUN apk add --no-cache openssl openssl-dev libc6-compat curl

# Copy backend files
COPY --from=backend-builder /app/backend/node_modules ./server/node_modules
COPY --from=backend-builder /app/backend/prisma ./server/prisma
COPY server/package*.json ./server/
COPY server/index.js ./server/
COPY server/config ./server/config
COPY server/middleware ./server/middleware
COPY server/models ./server/models
COPY server/routes ./server/routes
COPY server/scripts ./server/scripts
COPY server/docker-entrypoint.sh ./server/docker-entrypoint.sh

# Copy built frontend to backend public directory
COPY --from=frontend-builder /app/frontend/dist ./server/public

# Set working directory to server
WORKDIR /app/server

# Make entrypoint executable
RUN chmod +x docker-entrypoint.sh

# Expose port
EXPOSE 3001

# Health check
HEALTHCHECK --interval=30s --timeout=10s --start-period=40s --retries=3 \
  CMD curl -f http://localhost:3001/health || exit 1

# Start the application
CMD ["./docker-entrypoint.sh"]

