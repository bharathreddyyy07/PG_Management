# PG Management - Architecture (Initial)

## High-Level Components
1. **Frontend (React + Vite)**
   - Admin and manager dashboard UI
   - Tenant self-service views
2. **Backend API (Node.js + Express + TypeScript)**
   - Authentication and authorization
   - Domain modules (properties, tenants, billing)
3. **PostgreSQL**
   - Source of truth for operational data
4. **Object Storage (future phase)**
   - Tenant document uploads

## Initial Backend Module Boundaries
- `auth`: login, token refresh, role claims
- `users`: admin, manager, tenant account records
- `properties`: properties, rooms, beds
- `tenants`: tenant profile and allocations
- `billing`: invoices and payments

## Security Baseline
- Password hashing with bcrypt
- JWT access and refresh strategy
- Role-based authorization middleware
- Input validation on all write operations

## Deployment Shape (Initial)
- Frontend hosted as static site
- Backend containerized service
- Managed PostgreSQL instance

## API Conventions (Initial)
- Prefix: `/api/v1`
- JSON request/response payloads
- RFC7807-like error body style
