
# CodeSolve

CodeSolve is a full-stack coding practice platform. Browse programming challenges, run code against test cases, submit solutions, and track your progress on the leaderboard.

## Features

- Coding challenges with an in-browser Monaco editor
- Code execution for Java, C++, Python, and JavaScript
- User accounts, profiles, submission history, and progress dashboards
- Leaderboards, contest registration, and certificate verification
- Admin tools for adding coding problems

## Tech stack

| Layer | Technologies |
| --- | --- |
| Frontend | React, TypeScript, Vite, Tailwind CSS, Monaco Editor |
| Backend | Java, Spring Boot, Spring Security, Spring Data JPA, Maven |
| Database | PostgreSQL, Flyway |
| Code execution | Docker |

## Project structure

```text
frontend/           React application
backend/            Spring Boot API and database migrations
docker-compose.yml   PostgreSQL and backend service definitions
```

## Run locally

Install **Node.js 22.12 or later**, **JDK 21 or later**, and **Docker with Compose**. Start Docker before running the application.

### 1. Start PostgreSQL

From the repository root, run:

```sh
docker compose up -d postgres
```

PostgreSQL listens on port `5433`. The Compose backend service references a missing Dockerfile, so use the Maven wrapper to start the API.

### 2. Start the backend

In a new terminal, run:

```powershell
cd backend
.\mvnw.cmd spring-boot:run
```

On macOS or Linux, use `./mvnw spring-boot:run`. The API listens on port `8081`, and Flyway applies the database migrations at startup.

### 3. Start the frontend

In another terminal, run:

```sh
cd frontend
npm ci
npm run dev
```

Open [CodeSolve](http://localhost:3000). The Vite development server forwards `/api` requests to the backend.

## API and configuration

- [Swagger UI](http://localhost:8081/swagger-ui.html)
- [OpenAPI JSON](http://localhost:8081/v3/api-docs)
- [Postman collection](backend/postman_collection.json)

The backend uses PostgreSQL connection settings and a JWT signing secret. Password-reset emails require SMTP credentials. Keep private values in local environment variables or an external Spring configuration file.

## Build and test

| Directory | Command | Purpose |
| --- | --- | --- |
| `frontend/` | `npm run lint` | Check TypeScript |
| `frontend/` | `npm run build` | Build the frontend into `dist/` |
| `backend/` | `.\mvnw.cmd test` | Run backend tests on Windows |
| `backend/` | `./mvnw test` | Run backend tests on macOS or Linux |
````
