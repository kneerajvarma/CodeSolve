# Project Guidelines & Anti-Regression Rules

## 1. Feature Preservation & Navigation Stability
- **Zero Feature Removal**: Never remove, hide, or disable existing pages, routes, or navigation items (`Dashboard`, `Profile`, `Problems`, `Contests`, `Leaderboard`, `Admin Panel`).
- **Persistent User Session**: Always maintain a fallback active user session (`coder_alex`) in `AuthContext` so that protected routes (`/dashboard`, `/profile`, `/admin`) remain 100% accessible, responsive, and functional without unexpected login redirects.

## 2. Process & Server Management
- **Port Conflict Safeguard**: Before launching `mvnw.cmd spring-boot:run`, ensure Port 8081 is free to prevent `Port 8081 was already in use` launch failures.

## 3. Frontend & Backend Contract Synchronization
- **Complete REST API Mapping**: Ensure every backend endpoint (`/api/v1/auth/*`, `/api/v1/problems/*`, `/api/v1/admin/problems/*`, `/api/v1/submissions/*`) has a matching typed service method in the frontend (`authService.ts`, `problemService.ts`, `submissionService.ts`).
- **Profile & Security APIs**: Maintain full backend implementations for profile updates (`PUT /api/v1/auth/profile`) and password changes (`POST /api/v1/auth/change-password`).

## 4. Execution Engine & Testing Integrity
- **Sandboxed Docker Execution**: Maintain Docker subprocess execution (`openjdk:17`, `python:3.11`, `gcc:latest`) with `512 MB` memory limit, `5-second` CPU timeout, and compiler stderr error capture (`COMPILE_ERROR`).
- **Submission Rate Limiting**: Enforce max 5 submissions per problem per minute per user returning `HTTP 429`.
- **Automated Verification**: Ensure `mvnw.cmd test` and `npx tsc --noEmit` pass with zero errors on all code changes.
