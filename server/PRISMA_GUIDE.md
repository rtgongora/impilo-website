# Prisma ORM Guide

This project uses [Prisma](https://www.prisma.io/) as the Object-Relational Mapping (ORM) tool for PostgreSQL.

## Why Prisma?

- **Type Safety**: Auto-generated TypeScript types for all database operations
- **Developer Experience**: Intuitive API and excellent tooling
- **Migrations**: Built-in migration system for schema changes
- **Performance**: Optimized queries and connection pooling
- **Database Introspection**: Automatically sync schema from existing databases

## Project Structure

```
server/
├── prisma/
│   ├── schema.prisma      # Database schema definition
│   └── migrations/        # Migration files (auto-generated)
├── models/
│   ├── Submission.js      # Uses Prisma Client
│   ├── Admin.js          # Uses Prisma Client
│   └── Whitelist.js      # Uses Prisma Client
└── config/
    └── database.js       # Prisma Client initialization
```

## Schema Definition

The database schema is defined in `prisma/schema.prisma`. This file contains:

- **Data Source**: PostgreSQL connection configuration
- **Generator**: Prisma Client generator settings
- **Models**: Database table definitions

### Example Model

```prisma
model CopSubmission {
  id                Int      @id @default(autoincrement())
  fullName          String   @db.VarChar(255)
  email             String   @db.VarChar(255)
  submittedAt       DateTime @default(now())
  
  @@map("cop_submissions")
  @@index([email])
}
```

## Common Tasks

### 1. Generate Prisma Client

After installing dependencies or modifying the schema:

```bash
npm run prisma:generate
```

This generates the Prisma Client with TypeScript types.

### 2. Create a Migration

When you modify `schema.prisma`:

```bash
npm run prisma:migrate
```

This will:
- Create a new migration file
- Apply it to your database
- Regenerate Prisma Client

### 3. Apply Migrations (Production)

In production, use:

```bash
npm run prisma:deploy
```

This applies pending migrations without creating new ones.

### 4. View Database in Browser

Open Prisma Studio:

```bash
npm run prisma:studio
```

Access at `http://localhost:5555`

### 5. Reset Database

⚠️ **Warning**: This deletes all data!

```bash
npx prisma migrate reset
```

## Using Prisma Client

### In Models

```javascript
import prisma from '../config/database.js';

// Create
const submission = await prisma.copSubmission.create({
  data: {
    fullName: 'John Doe',
    email: 'john@example.com',
  },
});

// Find Many
const submissions = await prisma.copSubmission.findMany({
  where: {
    email: { contains: 'example.com' },
  },
  orderBy: { submittedAt: 'desc' },
  take: 10,
  skip: 0,
});

// Find Unique
const submission = await prisma.copSubmission.findUnique({
  where: { id: 1 },
});

// Update
await prisma.copSubmission.update({
  where: { id: 1 },
  data: { fullName: 'Jane Doe' },
});

// Delete
await prisma.copSubmission.delete({
  where: { id: 1 },
});

// Count
const count = await prisma.copSubmission.count({
  where: { email: { contains: 'example.com' } },
});
```

## Query Examples

### Filtering

```javascript
// Case-insensitive search
await prisma.copSubmission.findMany({
  where: {
    fullName: { contains: 'john', mode: 'insensitive' },
  },
});
```

### Relations (if added)

```javascript
// If you add relations in the future
await prisma.adminUser.findUnique({
  where: { id: 1 },
  include: {
    // related models
  },
});
```

### Transactions

```javascript
await prisma.$transaction([
  prisma.copSubmission.create({ data: {...} }),
  prisma.whitelistedEmail.create({ data: {...} }),
]);
```

## Environment Variables

Prisma uses the `DATABASE_URL` environment variable:

```env
DATABASE_URL=postgresql://user:password@localhost:5432/database_name
```

Or use individual components (automatically constructed):
```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=impilo_db
DB_USER=postgres
DB_PASSWORD=postgres
```

## Best Practices

1. **Always generate Prisma Client** after schema changes
2. **Use migrations** for schema changes, never modify database directly
3. **Review migration files** before applying in production
4. **Use transactions** for multiple related operations
5. **Index frequently queried fields** in the schema
6. **Use select** to limit returned fields for better performance

## Troubleshooting

### "Prisma Client not generated"

Run: `npm run prisma:generate`

### "Migration conflicts"

Reset migrations: `npx prisma migrate reset` (⚠️ deletes data)

### "Connection errors"

Check `DATABASE_URL` and ensure PostgreSQL is running.

### "Schema out of sync"

Run: `npx prisma db pull` to sync schema from database, or `npx prisma migrate dev` to apply migrations.

## Resources

- [Prisma Documentation](https://www.prisma.io/docs)
- [Prisma Client API Reference](https://www.prisma.io/docs/reference/api-reference/prisma-client-reference)
- [Prisma Migrate Guide](https://www.prisma.io/docs/guides/migrate)

