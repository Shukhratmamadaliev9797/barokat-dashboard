# System Architecture & Development Standards

This document serves as the foundational guide for the **barakot-book** project. It must be read by any developer or AI agent before making changes to ensure architectural alignment and adherence to strict engineering rules.

---

## 1. High-Level Architecture

The project is a full-stack system designed for scalability, using a microservices-oriented backend and a micro-frontend (MFE) architecture for the frontend.

### **Backend (NestJS Monorepo)**
- **Gateway (`backend/apps/gateway`)**: The single entry point for all external requests. It handles:
  - Global Rate Limiting (Throttler).
  - JWT Validation for external clients.
  - Request routing via `ProxyService` with **Bulkhead** pattern (50 concurrent max, 200 queue).
  - Inter-service security via `x-internal-token` (signed JWT).
- **Parent API (`backend/apps/src`)**: Manages core logic: Auth, User Management, and Access Control.
- **Microservices (`backend/apps/microservices/*`)**: Specialized services (e.g., `building`) that run independently and communicate via the Gateway or internal bus.
- **Shared Libraries (`backend/libs/*`)**:
  - `common`: Global entities (User), DTOs, and utility modules (Cache, Logging).
  - `access-control`: RBAC core (Roles, Permissions).
  - `policy`: Centralized authorization logic using the `PolicyService`.
  - `contracts`: Cross-service DTO interfaces.

### **Frontend (Nx + Vite + Module Federation)**
- **Shell (`frontend/apps/shell`)**: The host application that provides global navigation and layout.
- **Remote Apps (`frontend/apps/dashboard`)**: Independent MFEs loaded dynamically by the Shell.
- **Shared Libraries (`frontend/libs/*`)**:
  - `ui`: Reusable design system components (Typography, Button, etc.).
  - `store`: Redux Toolkit for global state (Auth, Permissions).
  - `api`: Centralized data-fetching logic using constant paths.
  - `i18n`: Internationalization with mandatory support for `en`, `ru`, `uz-Latn`, `uz-Cyrl`.

---

## 2. Engineering Standards (Mandatory)

### **Backend Rules**
1.  **File Size**: Files should generally stay under **300 lines**. Use `backend/find-long-files.js` to monitor.
2.  **Module Structure**: Every feature MUST follow the standard folder structure:
    - `dto/`, `entities/`, `helpers/`, `transformers/`, `services/`, `<feature>.controller.ts`, `<feature>.module.ts`.
3.  **Database**: PostgreSQL + TypeORM.
    - `synchronize: false` is enforced. All schema changes MUST use migrations.
    - Entities must extend base classes (usually provided in `@common/entities`).
4.  **Security**:
    - Never hardcode secrets. Use `ConfigService`.
    - Inter-service calls require the `x-internal-token` header.

### **Frontend Rules**
1.  **File Size (Strict)**: React component files MUST be **200 lines or fewer**. If exceeded, split into sub-components.
2.  **Typography**: **NEVER** use raw HTML tags (`p`, `span`, `h1-h6`, `label`). Use the `Typography` component from `@frontend-nx2/ui`.
3.  **Styling**: 
    - Use design tokens from `libs/ui/src/lib/tokens/design.ts`. 
    - Avoid Tailwind utility classes for colors/fonts; use the provided tokens or `Typography` tones.
4.  **i18n**: No hardcoded user-facing strings. Use `t()` or `<Trans>`. Shared strings go to `libs/i18n`, app-specific to `apps/*/src/i18n`.
5.  **API/Types**:
    - Shared types go in `libs/interfaces` as `.d.ts` files.
    - Global API logic stays in `libs/api`.
    - Use `libs/api/src/path.ts` for all URLs.

---

## 3. Communication & State

- **Interservice**: Gateway -> Internal Services (HTTP with internal JWT).
- **Frontend-Backend**: All requests must go through the Gateway (`/api/v1/...`).
- **State Management**: Redux Toolkit for UI state and Auth persistence.
- **Validation**: `class-validator` (Backend) and `yup` + `react-hook-form` (Frontend).

---

## 4. Key CLI Commands

| Action | Backend (in `/backend`) | Frontend (in `/frontend`) |
| :--- | :--- | :--- |
| **Start Dev** | `npm run start:dev` | `npm run dev` |
| **Lint** | `npm run lint` | `npm run lint` |
| **Typecheck** | `npm run typecheck` | `npm run typecheck` |
| **Test** | `npm run test` | `nx run-many -t test` |
| **Migrations** | `npm run migration:generate` | N/A |
| **New Module** | `npm run module:new` | `npx nx g ./tools/generators/feature` |

---

## 5. Directory Mapping
- **Backend Config**: `backend/.env`
- **Frontend Tokens**: `frontend/libs/ui/src/lib/tokens/design.ts`
- **Global Types**: `frontend/libs/interfaces/src/`
- **Backend Common**: `backend/libs/common/src/`
