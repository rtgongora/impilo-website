import { PrismaClient } from '@prisma/client';

// Construct DATABASE_URL if not provided
if (!process.env.DATABASE_URL) {
  const dbHost = process.env.DB_HOST || 'localhost';
  const dbPort = process.env.DB_PORT || 5432;
  const dbName = process.env.DB_NAME || 'impilo_db';
  const dbUser = process.env.DB_USER || 'postgres';
  const dbPassword = process.env.DB_PASSWORD || 'postgres';
  
  process.env.DATABASE_URL = `postgresql://${dbUser}:${dbPassword}@${dbHost}:${dbPort}/${dbName}`;
}

// Create Prisma Client instance
const prisma = new PrismaClient({
  log: process.env.NODE_ENV === 'development' ? ['query', 'error', 'warn'] : ['error'],
});

// Test connection with retry logic
const testConnection = async (retries = 5, delay = 2000) => {
  for (let i = 0; i < retries; i++) {
    try {
      await prisma.$connect();
      console.log('Connected to PostgreSQL database via Prisma');
      return true;
    } catch (error) {
      if (i === retries - 1) {
        throw error;
      }
      console.log(`Database connection attempt ${i + 1} failed, retrying in ${delay}ms...`);
      await new Promise(resolve => setTimeout(resolve, delay));
    }
  }
};

// Test connection on startup
testConnection().catch((err) => {
  console.error('Failed to connect to PostgreSQL:', err.message);
  process.exit(-1);
});

// Handle graceful shutdown
process.on('beforeExit', async () => {
  await prisma.$disconnect();
});

// Initialize database schema (Prisma handles this via migrations)
export const initDatabase = async () => {
  try {
    // Ensure connection is ready
    await testConnection();
    
    // Prisma migrations handle schema creation
    // This function can be used for any additional initialization
    console.log('Database ready (schema managed by Prisma migrations)');
  } catch (error) {
    console.error('Error initializing database:', error);
    throw error;
  }
};

// Export Prisma client
export default prisma;
