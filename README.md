# Personal Task Manager API

A Node.js and Express backend for user authentication and personal task management. Users can register, login, and manage only their own tasks.

## Features

- JWT based authentication
- User-specific task CRUD
- PostgreSQL with Sequelize
- Global error handling
- Request logging with Morgan and Winston
- Manual rate limiting
- Healthcheck endpoint
- ESLint setup
- Database migration files for users and tasks

## Setup

Install dependencies:

```bash
npm install
```

Create a `.env` file using `.env.example` as reference:

```bash
cp .env.example .env
```

Start the server:

```bash
npm run dev
```

Run lint:

```bash
npm run lint
```

## Environment Variables

```env
PORT=8001
DB_NAME=taskmanager
DB_USER=your_db_user
DB_PASSWORD=your_db_password
DB_HOST=localhost
DB_PORT=5432
DB_DIALECT=postgres
JWT_SECRET=your_jwt_secret
```

## API Routes

Health:

```txt
GET /health
```

Auth:

```txt
POST /auth/register
POST /auth/login
```

Tasks:

```txt
GET    /tasks
POST   /tasks/create
GET    /tasks/:id
PUT    /tasks/:id
DELETE /tasks/:id
```

Task filters and sorting:

```txt
GET /tasks?priority=high
GET /tasks?status=pending
GET /tasks?dueDateFrom=2026-07-01&dueDateTo=2026-07-31
GET /tasks?sortBy=dueDate&sortOrder=ascending
GET /tasks?sortBy=priority&sortOrder=descending
```

Task routes require an authorization token:

```txt
Authorization: Bearer <token>
```

## Project Structure

```txt
config/        app configuration
connections/   database connection
controllers/   request and response handlers
middleware/    auth, error handler, rate limiter
migrations/    database table migrations
models/        Sequelize models and associations
routes/        API route definitions
services/      business logic
utils/         logger setup
```
