# Backend Development Guide

## Project Architecture
- **`app.js`**: Configures and initializes the Express application instance, attaches global middlewares, and mounts top-level routes.
- **`server.js`**: Application entry point responsible for initializing environment configuration, connecting to necessary services, and starting the HTTP server on the configured port.
- **`routes/`**: Defines API route definitions and maps incoming HTTP endpoints and methods to their respective controller functions.
- **`controllers/`**: Handles incoming HTTP requests, extracts parameters/payloads, invokes relevant service logic, and formats HTTP responses.
- **`services/`**: Encapsulates core business logic, domain operations, and orchestrations independent of HTTP transport details.
- **`middleware/`**: Houses custom Express middlewares such as authentication checks, request validation, logging, and centralized error handling.
- **`db/`**: Manages database client setup, connection pooling, migrations, and database query executions.
- **`utils/`**: Contains shared helper functions, constants, and utility modules used across the backend.
- **`tests/`**: Contains unit, integration, and end-to-end tests for verifying backend functionality.

## Current Progress
- [x] Project setup
- [x] Express application
- [ ] Environment configuration
- [ ] Middleware
- [ ] Routing
- [ ] Controllers
- [x] PostgreSQL connection
- [ ] Database schema
- [ ] Application APIs
- [ ] Authentication
- [ ] GEE integration
- [ ] ML integration
- [ ] Testing
- [ ] Deployment

## Development Rules
- Work on one stage at a time.
- Do not implement future stages unless explicitly requested.
- Keep the architecture modular.
- Do not add dependencies unless they are necessary.
- Do not put secrets or credentials in Git.
- Do not create duplicate functionality.
- Prefer simple implementations over unnecessary abstractions.
- Before modifying existing architecture, explain why the change is necessary.

## Change Log

### 2026-08-22
- **Task**: PostgreSQL connection pool setup and connectivity verification
- **Files Changed**:
  - `package.json`
  - `package-lock.json`
  - `.env.example`
  - `.env`
  - `src/db/index.js`
  - `src/server.js`
  - `src/app.js`
  - `AGENTS.md`
- **Important Decisions**:
  - Installed `pg` and `dotenv` for connection management and environment variable parsing.
  - Implemented database module `src/db/index.js` creating a reusable `pg.Pool` instance and `testConnection()` helper using environment variables (`DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, `DB_PASSWORD`).
  - Added connection test on server startup in `src/server.js` ensuring the server only listens if PostgreSQL is reachable, with clean error handling on failure.
  - Updated `GET /api/health` in `src/app.js` to perform a live database check and return database connection status and server time.
  - Updated `.env.example` with database connection keys without hardcoded secrets.
- **Verification Performed**:
  - Successfully tested connection to PostgreSQL database `backend_db`.
  - Started the server and verified startup logs confirming DB connection and HTTP listener on port 3000.
  - Verified `GET /api/health` returns HTTP 200 with `{ "status": "ok", "message": "API is running", "database": { "status": "connected", "serverTime": "..." } }`.
  - Tested failed connection error handling with invalid credentials.

### 2026-08-22
- **Task**: Express application setup and health check endpoint
- **Files Changed**:
  - `src/app.js`
  - `src/server.js`
  - `AGENTS.md`
- **Important Decisions**:
  - Configured Express instance with `express.json()` middleware in `src/app.js`.
  - Added minimal `GET /api/health` route in `src/app.js` returning `{ status: 'ok', message: 'API is running' }`.
  - Configured `src/server.js` to import the app and listen on port 3000 (defaulting to process.env.PORT).
  - Kept route definitions out of `src/server.js`.
- **Verification Performed**:
  - Started the server on port 3000.
  - Verified `GET /api/health` returns HTTP 200 with JSON payload `{"status":"ok","message":"API is running"}`.

### 2026-08-22
- **Task**: Initial project structure setup and AGENTS.md creation
- **Files Changed**:
  - `package.json`
  - `package-lock.json`
  - `.gitignore`
  - `.env.example`
  - `README.md`
  - `AGENTS.md`
  - `src/app.js`
  - `src/server.js`
  - `src/routes/`
  - `src/controllers/`
  - `src/services/`
  - `src/middleware/`
  - `src/db/`
  - `src/utils/`
  - `tests/`
- **Important Decisions**:
  - Initialized Node.js project using npm with Express installed.
  - Established modular directory structure keeping subdirectories empty until respective development stages.
  - Configured `src/server.js` as the application entry point and `src/app.js` for Express configuration.
  - Added `.env` and `node_modules/` to `.gitignore`.
- **Verification Performed**:
  - Verified directory layout matches required structure.
  - Verified Express installation and `package.json` configuration.
  - Verified syntax of `src/app.js` and `src/server.js`.
