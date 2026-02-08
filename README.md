# Backend Template

NestJS + Fastify + Prisma backend template with Repository Pattern.

## Tech Stack

- **NestJS 10** with **Fastify** adapter
- **Prisma** ORM with **PostgreSQL**
- **JWT** authentication (Passport)
- **class-validator** + **class-transformer** for validation
- **Swagger/OpenAPI** documentation

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Copy env file
cp .env.example .env

# 3. Start database
npm run docker:up

# 4. Generate Prisma client
npm run prisma:generate

# 5. Run migrations
npm run prisma:migrate

# 6. (Optional) Seed database
npm run prisma:seed

# 7. Start development server
npm run start:dev
```

## Available Scripts

| Script | Description |
|--------|-------------|
| `npm run start:dev` | Development with watch mode |
| `npm run start:prod` | Production mode |
| `npm run build` | Compile TypeScript |
| `npm run lint` | ESLint |
| `npm run format` | Prettier |
| `npm run test` | Unit tests |
| `npm run test:e2e` | E2E tests |
| `npm run test:cov` | Test coverage |
| `npm run prisma:generate` | Generate Prisma Client |
| `npm run prisma:migrate` | Run migrations (dev) |
| `npm run prisma:migrate:deploy` | Run migrations (prod) |
| `npm run prisma:studio` | Open Prisma Studio |
| `npm run prisma:seed` | Seed database |
| `npm run docker:up` | Start Docker containers |
| `npm run docker:down` | Stop Docker containers |

## API Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| `GET` | `/api/v1/health` | No | Health check |
| `POST` | `/api/v1/auth/register` | No | Register user |
| `POST` | `/api/v1/auth/login` | No | Login |
| `GET` | `/api/v1/users` | Yes | List users |
| `GET` | `/api/v1/users/me` | Yes | Current user profile |
| `GET` | `/api/v1/users/:id` | Yes | Get user by ID |
| `PATCH` | `/api/v1/users/:id` | Yes | Update user |
| `DELETE` | `/api/v1/users/:id` | Yes | Delete user |

Swagger docs available at: `http://localhost:3000/api/docs`

## Architecture

```
Controller → Service → Repository (interface) → Prisma → PostgreSQL
```

- **Controllers** handle HTTP, validate DTOs
- **Services** contain business logic, inject repositories via interface
- **Repositories** implement data access interface using Prisma
- **DTOs** are separate from Prisma entities

## Environment Variables

See `.env.example` for all required variables.
