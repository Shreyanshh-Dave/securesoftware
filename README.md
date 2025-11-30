# SafeHome Connect – Setup Guide

## 1. Prerequisites

Install the following:

- Node.js (v18 or newer)
- npm (comes with Node)
- Docker + Docker Compose
- Git

---

## 2. Clone the Repository

```bash
git clone https://github.com/Shreyanshh-Dave/securesoftware.git
cd securesoftware
```

### Project Structure

```
securesoftware/
  client/    # React + Vite frontend
  server/    # Node + Express backend
  docker-compose.yml
```

---

## 3. Start the Database (Docker)

From the project root:

```bash
docker-compose up -d
```

This starts PostgreSQL using the configuration in docker-compose.yml.

---

## 4. Create Environment Files

### 4.1 Backend (server/.env)

```bash
cd server
```

Create `.env`:

```
DATABASE_URL=postgresql://safehome:safehome@localhost:5432/safehome
JWT_SECRET=super-secret-change-this
CLIENT_ORIGIN=http://localhost:5173
NODE_ENV=development
PORT=4000
```

### 4.2 Frontend (client/.env)

```bash
cd ../client
```

Create `.env`:

```
VITE_API_BASE_URL=http://localhost:4000
```

---

## 5. Install Dependencies

### 5.1 Backend

```bash
cd server
npm install
```

Run Prisma:

```bash
npx prisma migrate dev
npx prisma db seed   # only if seed script exists
```

### 5.2 Frontend

```bash
cd ../client
npm install
```

---

## 6. Run the Application (Development)

Open two terminals.

### Terminal 1 — Backend

```bash
cd server
npm run dev
```

Backend runs at:

```
http://localhost:4000
```

### Terminal 2 — Frontend

```bash
cd client
npm run dev
```

Frontend runs at:

```
http://localhost:5173
```

---

## 7. Test Main Features

### Authentication
- Register as client or worker
- Login (HTTP-only cookie)

### Client
- Create booking
- View own bookings

### Worker
- View bookings only from same area

### Check-in
- Enter venue code (no GPS, no personal data)

### Privacy
- View all own data
- Delete all data

---

## 8. Stop Services

Stop backend/frontend:

```
Ctrl + C
```

Stop database:

```bash
docker-compose down
```

---

## 9. Production Build (Overview)

### Frontend

```bash
cd client
npm run build
```

### Backend

```bash
cd server
npm run build
npm start
```

Ensure production environment variables are configured correctly.
