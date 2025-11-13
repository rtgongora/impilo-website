# Impilo Backend API

Backend API server for managing Community of Practice signup submissions.

## Quick Start with Docker

The easiest way to run the backend is using Docker Compose:

```bash
# From project root
docker-compose up -d
```

This will start both PostgreSQL and the backend API server. See the main [DOCKER_SETUP.md](../DOCKER_SETUP.md) for detailed instructions.

## Manual Setup

### Prerequisites

- Node.js (v18 or higher)
- PostgreSQL (v12 or higher)
- npm or yarn

### Setup Steps

1. Install dependencies:
```bash
cd server
npm install
```

2. Create a `.env` file in the `server/` directory:
```bash
cp .env.example .env
```

3. Update the `.env` file with your PostgreSQL configuration:
```env
PORT=3001
NODE_ENV=development
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRES_IN=24h
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/impilo_db
# Or use individual components:
# DB_HOST=localhost
# DB_PORT=5432
# DB_NAME=impilo_db
# DB_USER=postgres
# DB_PASSWORD=postgres
CORS_ORIGIN=http://localhost:5173
INITIAL_ADMIN_EMAILS=admin@mohcc.gov.zw
```

4. Make sure PostgreSQL is running and create the database:
```bash
createdb impilo_db
# Or using psql:
psql -U postgres -c "CREATE DATABASE impilo_db;"
```

5. Generate Prisma Client and run migrations:
```bash
npm run prisma:generate
npm run prisma:migrate
```

6. Start the server:
```bash
npm start
```

For development with auto-reload:
```bash
npm run dev
```

## Prisma ORM

This project uses [Prisma](https://www.prisma.io/) as the ORM for database operations.

### Prisma Commands

- `npm run prisma:generate` - Generate Prisma Client
- `npm run prisma:migrate` - Create and apply database migrations (development)
- `npm run prisma:deploy` - Apply migrations (production)
- `npm run prisma:studio` - Open Prisma Studio (database GUI)

### Database Migrations

Prisma manages database schema through migrations. When you modify the schema in `prisma/schema.prisma`:

1. Create a migration:
```bash
npm run prisma:migrate
```

2. This will:
   - Create a new migration file
   - Apply the migration to your database
   - Regenerate Prisma Client

### Schema File

The database schema is defined in `prisma/schema.prisma`. Models include:
- `CopSubmission` - Community of Practice signup submissions
- `AdminUser` - Admin user accounts
- `WhitelistedEmail` - Whitelisted email addresses

### Prisma Studio

View and edit your database data using Prisma Studio:
```bash
npm run prisma:studio
```

This opens a web interface at `http://localhost:5555` where you can browse and edit your database.

## Initial Setup

1. The server will automatically initialize the database schema on first run.

2. Whitelisted emails from `INITIAL_ADMIN_EMAILS` will be added to the whitelist automatically.

3. To create an admin account:
   - Make sure the email is whitelisted (either via `INITIAL_ADMIN_EMAILS` or by adding it manually to the database)
   - Register via the API:
   ```bash
   curl -X POST http://localhost:3001/api/auth/register \
     -H "Content-Type: application/json" \
     -d '{"email":"admin@mohcc.gov.zw","password":"your-secure-password"}'
   ```

4. Login via the admin dashboard at `/admin` in the frontend.

## API Endpoints

### Public Endpoints

- `POST /api/submissions` - Submit new CoP application

### Authentication Endpoints

- `POST /api/auth/register` - Register new admin (email must be whitelisted)
- `POST /api/auth/login` - Admin login
- `GET /api/auth/verify` - Verify JWT token

### Protected Endpoints (require authentication)

- `GET /api/submissions` - Get all submissions (with pagination and search)
- `GET /api/submissions/:id` - Get single submission
- `GET /api/admin/whitelist` - Get all whitelisted emails
- `POST /api/admin/whitelist` - Add email to whitelist
- `DELETE /api/admin/whitelist/:email` - Remove email from whitelist

## Security

- Passwords are hashed using bcryptjs
- JWT tokens with expiration
- Email whitelist verification for admin access
- Rate limiting on form submissions
- CORS protection
- SQL injection prevention (parameterized queries)

## Database

The application uses PostgreSQL with Prisma ORM. Prisma provides:
- Type-safe database access
- Automatic migrations
- Query builder with excellent TypeScript support
- Database introspection and schema management

Make sure PostgreSQL is installed and running before starting the server.

## Docker

See [DOCKER_SETUP.md](../DOCKER_SETUP.md) for Docker setup instructions.
