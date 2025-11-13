#!/bin/bash

# Production Build Script for Impilo Website
# This script builds and runs the production Docker image

set -e

echo "🚀 Building Impilo Production Image..."

# Build the Docker image
docker compose build --no-cache

echo "✅ Build complete!"
echo ""
echo "📦 Starting services..."
docker compose up -d

echo ""
echo "✅ Services started!"
echo ""
echo "🌐 Application available at: http://localhost:3001"
echo "📚 API Documentation: http://localhost:3001/api-docs"
echo ""
echo "📊 View logs with: docker compose logs -f"
echo "🛑 Stop services with: docker compose down"

