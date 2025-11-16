# solid-sample-nest

A clean and scalable **NestJS + PostgreSQL** project architecture using **Docker**, supporting both **Development** and **Production** modes.

This setup includes:

- Multi-stage Docker builds  
- Environment separation (dev/prod)  
- Hot reload in development  
- Production optimized builds  
- PostgreSQL containers for both environments  
- Clean structure prepared for SOLID modular design  

---

## 🚀 Requirements

Make sure you have installed:

- **Docker**
- **Docker Compose**

No need to install Node.js or Nest CLI locally; everything runs inside containers.

---

## 🌍 Environment Files

The project uses three environment files:

### **1. `.env` (used for Docker Compose in Development)**

```env
APP_MODE=dev
PORT=12000

POSTGRES_HOST=postgres
POSTGRES_PORT=5432
POSTGRES_USER=nestuser
POSTGRES_PASSWORD=nestpass
POSTGRES_DB=solid_sample_db
# solid-sample-nest

A clean and scalable **NestJS + PostgreSQL** project architecture using **Docker**, supporting both **Development** and **Production** modes.

This setup includes:

- Multi-stage Docker builds  
- Environment separation (dev/prod)  
- Hot reload in development  
- Production optimized builds  
- PostgreSQL containers for both environments  
- Clean structure prepared for SOLID modular design  

---

## 🚀 Requirements

Make sure you have installed:

- **Docker**
- **Docker Compose**

No need to install Node.js or Nest CLI locally; everything runs inside containers.

---

## 🌍 Environment Files

The project uses three environment files:

### **1. `.env` (used for Docker Compose in Development)**

```env
APP_MODE=dev
PORT=12000

POSTGRES_HOST=postgres
POSTGRES_PORT=5432
POSTGRES_USER=nestuser
POSTGRES_PASSWORD=nestpass
POSTGRES_DB=solid_sample_db
2. .env.development (used by NestJS in Development)
env
Copy code
APP_MODE=dev
PORT=12000

POSTGRES_HOST=postgres
POSTGRES_PORT=5432
POSTGRES_USER=nestuser
POSTGRES_PASSWORD=nestpass
POSTGRES_DB=solid_sample_db
3. .env.production (used by Docker + NestJS in Production)
env
Copy code
APP_MODE=prod
PORT=12000

POSTGRES_HOST=postgres
POSTGRES_PORT=5432
POSTGRES_USER=nestuser
POSTGRES_PASSWORD=nestpass
POSTGRES_DB=solid_sample_db
🟦 Development Mode
Uses:

Hot reload (yarn start:dev)

Swagger enabled

PostgreSQL Dev on port 5440

Local bind-mount for instant code updates

Start Development Mode
bash
Copy code
docker compose -f docker-compose.dev.yml up --build
Access URLs (Development)
Service	URL
API Root	http://localhost:12000/
Swagger UI	http://localhost:12000/api/docs
PostgreSQL Dev	localhost:5440

pgAdmin Connection Example
yaml
Copy code
Host: localhost
Port: 5440
User: nestuser
Password: nestpass
Database: solid_sample_db
🟥 Production Mode
Uses:

Optimized built code (node dist/main.js)

No hot reload

Swagger disabled for security

PostgreSQL Prod on port 5441

Start Production Mode
bash
Copy code
docker compose -f docker-compose.prod.yml up --build -d
Access URLs (Production)
Service	URL
API Root	http://localhost:12000/
Swagger UI	Disabled
PostgreSQL Prod	localhost:5441

📁 Project Structure
bash
Copy code
.
├── src/
│   ├── main.ts               # App bootstrap (Swagger enabled only in dev)
│   ├── app.module.ts         # ConfigModule + TypeORM
│   ├── core/                 # Core logic (base classes, interfaces)
│   ├── shared/               # Shared DTOs, utilities, helpers
│   └── modules/              # Domain modules (users, blogs, etc.)
│
├── Dockerfile
├── docker-compose.dev.yml
├── docker-compose.prod.yml
├── .env
├── .env.development
├── .env.production
└── README.md
🛠 Useful Commands
Stop Development Mode
bash
Copy code
docker compose -f docker-compose.dev.yml down
Stop Production Mode
bash
Copy code
docker compose -f docker-compose.prod.yml down
View Logs (Development)
bash
Copy code
docker logs -f solid-sample-nest-dev
View Logs (Production)
bash
Copy code
docker logs -f solid-sample-nest-prod
🔒 Notes
Development Environment
TypeORM synchronize: true

Swagger enabled

Verbose logging

Production Environment
TypeORM synchronize: false

Swagger disabled (recommended)

Optimized Docker image using prod target

🧭 Next Steps (SOLID Architecture)
The project is ready for clean SOLID architecture modules.

Suggested module structure:

pgsql
Copy code
modules/
  users/
    domain/
    application/
    infrastructure/
    presentation/
  blogs/
    domain/
    application/
    infrastructure/
    presentation/
You can now start building domain modules (Users, Blogs, etc.) with full separation between layers.

Enjoy clean architecture & happy coding! 🚀