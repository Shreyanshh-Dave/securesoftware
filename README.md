# SafeHome Connect

SafeHome Connect is a privacy-by-design home services and COVID-aware web application.

Features:
- Register as client or worker with minimal data: email, password, display name, area.
- Clients can book home services without storing full addresses.
- Workers can only see jobs in their own area.
- Users can perform anonymous check-ins using a venue code without GPS.
- Users can view and delete their own bookings and visit data.

Tech stack:
- Client: React, TypeScript, Vite, React Router, React Query, Zustand, Axios, plain CSS.
- Server: Node.js, TypeScript, Express.
- Database: PostgreSQL via Prisma.
- Auth: JWT with HTTP-only cookies.
- Validation: Zod.
- Security: helmet, cors, bcryptjs.

Setup:

1) Database via docker-compose:

```bash
docker-compose up -d
