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

## Domain & Data Architecture

### Hierarchy
```
State
  ↓
District
  ↓
Village
  ↓
Farm (farm_id, name, owner_name, village_id, total_land_area_hectares)
  ↓
Farm Crop Records (record_id, farm_id, season_id, agricultural_year, crop_id, cultivated_area_hectares, current_irrigation_method_id)
  ↓
Audits (audit_id, record_id, auditor_id, actual_irrigation_method_id, adoption_status, audit_date, notes)
```

### Actor Model & Entity Separation
- **Authenticated System Users (`users` table)**:
  - `VILLAGE_HEAD`: Assigned `village_id`. Manages farms and seasonal farm crop records for their assigned village.
  - `AUDITOR`: Assigned `district_id`. Verifies post-season irrigation adoption by recording audits on farm crop records for farms in their district.
  - `GOVERNMENT_EMPLOYEE`: Broader administrative/policy oversight.
  - `ADMIN`: Platform account and system configuration.
- **Farms (`farms` entity - NOT authenticated users)**:
  - The system tracks individual **FARMS** rather than farmer personal accounts.
  - A farm belongs to exactly one village (`village_id`).
  - Farmers / farm owners do NOT have user accounts and never log into or directly interact with the platform.
- **Agricultural Lookups**:
  - `seasons`: `Kharif`, `Rabi`, `Zaid`.
  - `crops`: `Rice` (High), `Wheat` (Medium), `Millet` (Low).
  - `irrigation_methods`: `Flood Irrigation`, `Drip Irrigation`, `Sprinkler Irrigation`.
- **Deferred Functionality (Intentionally NOT in Database Schema)**:
  - Machine Learning & Groundwater predictions
  - Irrigation recommendation engines
  - Government schemes & interventions
  - Performance calculations & village scoring
  - Credits, credit wallets, transactions, & scheme redemption
  - GIS / PostGIS extensions

## Current Progress
- [x] Project setup
- [x] Express application
- [ ] Environment configuration
- [ ] Middleware
- [ ] Routing
- [ ] Controllers
- [x] PostgreSQL connection
- [x] Database schema
- [ ] Application APIs
- [x] Authentication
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
- **Task**: Authentication Security Hardening — Prohibit ADMIN Public Registration & Geographic Self-Assignment
- **Files Changed**:
  - `src/utils/constants.js`
  - `src/services/auth.service.js`
  - `tests/auth.test.js`
  - `AGENTS.md`
- **Important Decisions & Architecture Notes**:
  - Defined `PUBLIC_REGISTRATION_ROLES` (`VILLAGE_HEAD`, `AUDITOR`, `GOVERNMENT_EMPLOYEE`), explicitly excluding `ADMIN`.
  - Rejection of `ADMIN` in public registration with `HTTP 403 Forbidden` (*"Registration as ADMIN is not permitted via public registration"*).
  - Explicitly excluded `district_id` and `village_id` from registration persistence to guarantee users cannot self-assign geographic authority.
  - Expanded test suite to 14 automated integration tests covering `ADMIN` registration rejection, invalid role rejection, duplicate email, prevented geographic self-assignment, token authentication, and role authorization.
- **Verification Performed**:
  - Executed all 14 integration tests via `npm test`, achieving 100% pass rate.
  - Verified against PostgreSQL that no `ADMIN` user or geographic assignment is created via public registration.

### 2026-08-22
- **Task**: Database Schema Implementation (Farms, Agricultural Lookups, Seasonal Farm Crop Records, Audits) & Seeds
- **Files Changed**:
  - `database/migrations/003_create_farms.sql`
  - `database/migrations/004_create_agricultural_lookups.sql`
  - `database/migrations/005_create_farm_crop_records.sql`
  - `database/migrations/006_create_audits.sql`
  - `database/seeds/002_agricultural_lookup_seed.sql`
  - `AGENTS.md`
- **Important Decisions & Architecture Notes**:
  - Created `farms` table (`farm_id`, `name`, `owner_name`, `village_id` FK, `total_land_area_hectares`, `created_at`).
  - Created agricultural lookup tables: `seasons` (`season_id`, `name` UNIQUE), `crops` (`crop_id`, `name` UNIQUE, `water_requirement` CHECK), and `irrigation_methods` (`method_id`, `name` UNIQUE).
  - Created `farm_crop_records` table to preserve longitudinal historical agricultural data with composite uniqueness constraint `UNIQUE (farm_id, season_id, agricultural_year, crop_id)`.
  - Created `audits` table (`audit_id`, `record_id` FK, `auditor_id` FK, `actual_irrigation_method_id` FK, `adoption_status` CHECK `('PENDING', 'ADOPTED', 'NOT_ADOPTED')`, `audit_date`, `notes`, `created_at`).
  - Seeded prototype agricultural lookups (`database/seeds/002_agricultural_lookup_seed.sql`).
  - Confirmed: Zero deferred fields (credits, schemes, recommendations, predictions) added to any table.
- **Verification Performed**:
  - Applied migrations 003-006 and seed 002 against `backend_db`.
  - Verified all 10 domain and system tables, primary keys, foreign keys, and unique constraints.
  - Executed transactional relational workflow test (Farm -> Farm Crop Record -> Audit) verifying unique constraints and status check constraints.
  - Verified all 12 authentication integration tests continue to pass with `npm test`.

### 2026-08-22
- **Task**: Geography Foundation & User Geographic Assignment Implementation
- **Files Changed**:
  - `database/migrations/002_create_geography.sql`
  - `database/seeds/001_geography_seed.sql`
  - `src/services/auth.service.js`
  - `AGENTS.md`
- **Important Decisions & Architecture Notes**:
  - Implemented normalized geography schema with `SERIAL PRIMARY KEY`s:
    - `states`: (`state_id`, `name` UNIQUE)
    - `districts`: (`district_id`, `name`, `state_id` FK, `UNIQUE(name, state_id)`)
    - `villages`: (`village_id`, `name`, `district_id` FK, `UNIQUE(name, district_id)`)
  - Added geographic assignment foreign key columns to `users`:
    - `district_id` (`REFERENCES districts(district_id)`): Used by `AUDITOR` to govern their auditing scope.
    - `village_id` (`REFERENCES villages(village_id)`): Used by `VILLAGE_HEAD` to govern their village farm management scope. Their district is derived via `villages.district_id`.
  - Created prototype geographic seed data: 1 State (*Haryana*), 2 Districts (*Karnal*, *Kurukshetra*), and 4 Villages (*Gharaunda*, *Indri*, *Pehowa*, *Shahbad*).
  - Kept JWT token payload strictly minimal (`{ id, role }`).
  - Confirmed: Farmers are NOT system users; farms will be implemented in the subsequent domain stage.
- **Verification Performed**:
  - Successfully executed migration `002_create_geography.sql` and seed `001_geography_seed.sql` against `backend_db`.
  - Verified `states`, `districts`, and `villages` tables, foreign keys, unique composite constraints, and sequences.
  - Verified `users.district_id` and `users.village_id` columns and foreign key constraints.
  - Tested constraint enforcement: verified rejection of non-existent state/district IDs, duplicate district names in a state, and duplicate village names in a district.
  - Verified user geographic assignments for `VILLAGE_HEAD` and `AUDITOR`.
  - Verified all 12 authentication integration tests continue to pass with `npm test`.

### 2026-08-22
- **Task**: Domain Model Specification Update — Farm-Centric Tracking
- **Files Changed**:
  - `AGENTS.md`
- **Important Decisions & Architecture Notes**:
  - Updated domain specifications: The platform tracks individual **FARMS** (`farm_id`, `name`, `village_id`), NOT individual farmer accounts or user entities.
  - Confirmed hierarchy: `State` → `District` → `Village` → `Farm` → `Seasonal Records`.
  - Reaffirmed that farms/farmers are data subjects and NOT authenticated users; only `VILLAGE_HEAD`, `AUDITOR`, `GOVERNMENT_EMPLOYEE`, and `ADMIN` hold authentication accounts.
  - No database tables or authentication logic were modified in this step.

### 2026-08-22
- **Task**: Authentication & Role-Based Authorization Implementation
- **Files Changed**:
  - `package.json`
  - `package-lock.json`
  - `.env.example`
  - `.env`
  - `src/utils/constants.js`
  - `src/services/auth.service.js`
  - `src/middleware/auth.middleware.js`
  - `src/controllers/auth.controller.js`
  - `src/routes/auth.routes.js`
  - `src/app.js`
  - `tests/auth.test.js`
  - `AGENTS.md`
- **Important Decisions & Architecture Notes**:
  - Installed `bcryptjs` for secure password hashing (salt rounds = 10) and `jsonwebtoken` for stateless token-based authentication.
  - Implemented JWT token generation with minimal non-sensitive payload (`{ id, role }`) and configurable expiration (`24h`).
  - Read `JWT_SECRET` from environment variables, updated `.env.example` template without secrets, and kept `.env` ignored by Git.
  - Created authentication middleware `authenticateToken` requiring `Authorization: Bearer <token>` header, attaching decoded claims to `req.user`.
  - Created reusable role authorization middleware `requireRole(...allowedRoles)` verifying `req.user.role` with HTTP 403 Forbidden on mismatch.
  - Enforced authenticated system user roles (`VILLAGE_HEAD`, `AUDITOR`, `GOVERNMENT_EMPLOYEE`, `ADMIN`); disallowed non-system roles like `FARMER`.
  - Implemented endpoints: `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me`, and `GET /api/auth/admin-test`.
  - Guaranteed `password` and `password_hash` are never returned in any API responses.
- **Verification Performed**:
  - Successfully executed all 12 test cases via `tests/auth.test.js`:
    1. Registered `VILLAGE_HEAD` (201 Created)
    2. Registered `AUDITOR` (201 Created)
    3. Registered `GOVERNMENT_EMPLOYEE` (201 Created)
    4. Registered `ADMIN` (201 Created)
    5. Verified duplicate email rejection (409 Conflict)
    6. Verified invalid role (`FARMER`) rejection (400 Bad Request)
    7. Verified login with valid credentials returning JWT (200 OK)
    8. Verified login with invalid password rejection (401 Unauthorized)
    9. Verified `GET /api/auth/me` with valid JWT (200 OK, no password leaked)
    10. Verified `GET /api/auth/me` without token rejection (401 Unauthorized)
    11. Verified `GET /api/auth/admin-test` access granted for `ADMIN` (200 OK)
    12. Verified `GET /api/auth/admin-test` access forbidden for non-admin `VILLAGE_HEAD` (403 Forbidden)
    13. Verified `password_hash` is completely excluded from all API response payloads.

### 2026-08-22
- **Task**: Database schema creation for authenticated system users
- **Files Changed**:
  - `database/migrations/001_create_users.sql`
  - `AGENTS.md`
- **Important Decisions & Architecture Notes**:
  - Created initial migration `database/migrations/001_create_users.sql` for the `users` table (`id`, `name`, `email`, `password_hash`, `role`, `created_at`).
  - **Authenticated System User Roles**: The system restricts login/system accounts strictly to:
    1. `VILLAGE_HEAD`
    2. `AUDITOR`
    3. `GOVERNMENT_EMPLOYEE`
    4. `ADMIN`
  - **Farmers are NOT authenticated system users**: Farmers do not interact with or log into the system; they are data subjects managed by village heads and audited by auditors. `FARMER` is not an authentication role and is disallowed by the `role` CHECK constraint.
  - Enforced `SERIAL PRIMARY KEY` on `id`, `NOT NULL` on required fields, `UNIQUE` on `email`, and `DEFAULT CURRENT_TIMESTAMP` on `created_at`.
- **Verification Performed**:
  - Executed migration against `backend_db` PostgreSQL database.
  - Verified table existence, column definitions, data types, nullability, and defaults against `information_schema.columns`.
  - Verified primary key (`users_pkey`), unique email constraint (`users_email_key`), and role check constraint (`users_role_check`).
  - Tested constraint enforcement: verified rejection of duplicate emails and rejection of invalid roles (e.g. `FARMER`).
  - Verified initial table row count is `0`.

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
