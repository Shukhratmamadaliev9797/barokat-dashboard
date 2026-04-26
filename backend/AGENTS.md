# Repository Working Agreements (Project-wide)

These instructions are repository-wide and apply to all work in this project (`backend` + `frontend`).

## Scope And Priority
- If a nested `AGENTS.md` exists in a deeper folder, treat it as an addition/override for that scope.
- Follow hard-ignore and safety rules at all times.

## Hard Ignore Rules (Must Comply)
- Never open, read, summarize, list, grep, index, or scan anything under `node_modules/**`.
- Never open or parse `package-lock.json`.
- Avoid generated/output artifacts unless explicitly required:
  `dist/**`, `build/**`, `.next/**`, `coverage/**`, `.turbo/**`, `.cache/**`, `*.log`, binaries/media.

## Token Discipline (Navigation-First)
- Do not scan the whole repo by default.
- Prefer targeted navigation with filename hints and `rg`.
- Read only the minimum number of files needed to complete the task.
- Full-repo scan is allowed only when explicitly requested, while still obeying hard-ignore rules.

## Usage Saver Mode (Always-On)
- Keep responses concise by default; include only necessary details unless user asks for more.
- Start from user-provided file paths first; do not broaden search unless blocked.
- Initial exploration must be narrow:
  - open at most 1-3 likely files first,
  - use targeted `rg` with path scopes.
- Never scan generated/large artifacts when searching:
  - `--glob '!**/node_modules/**'`
  - `--glob '!**/dist/**'`
  - `--glob '!**/out-tsc/**'`
  - `--glob '!**/.next/**'`
  - `--glob '!**/*.tsbuildinfo'`
  - `--glob '!**/*.log'`
- Prefer sampled outputs (`head`, focused `sed` ranges) instead of dumping full command output.
- Do not run full-project lint/typecheck/build by default; run the smallest scoped check for changed files.
- Run full checks only when:
  - user explicitly asks, or
  - change is high-risk and cannot be validated locally in a narrow scope.

## Progressive Project Map
- Maintain a lightweight map at `.codex/PROJECT_MAP.md` (create it if missing).
- Keep it short and focused:
  - key top-level folders and purpose (1 line each),
  - backend entrypoints and module locations,
  - frontend app/router/layout entrypoints,
  - shared libs/packages and env/config locations.
- Update it only when you explored a new area to complete real work.

## Backend vs Frontend Execution
- Default for mixed requests:
  - implement backend changes directly,
  - do not edit frontend unless user explicitly asks for frontend/fullstack changes.
- If frontend is not explicitly allowed, provide a one-paragraph frontend handoff aligned with backend contract.

## Output Contract (Fast Mode)
- Final response should include a short summary and a `Changed files:` list (paths only).
- Show diffs/snippets only if explicitly requested.
- Show full file contents only if explicitly requested.

## Checks And Quality Gate
- Detect project tooling first; run only checks supported by the repo.
- For Node/TypeScript parts, ensure `typecheck` and `lint` scripts exist and are valid.
- Before finishing an implementation in affected scope:
  - run `npm run typecheck`,
  - run `npm run lint`,
  - fix all errors and warnings without suppression directives.
- Avoid `any`; prefer `unknown`, narrowing, unions, or generics.

## Backend Rules (Strict)
- Every `@Entity` table name must be singular (for example: `user`, `role`, `permission`, `building`).
- Do not introduce plural table names in any entity decorator.
- Every `@Entity` must extend `Extender` (or `PaymentExtender`) from `@common/entities/base.entity`.
- Do not hard-delete records; set `isActive=false`, set `deletedAt`, and save.
- Never expose `isActive` or `deletedAt` in API responses.
- Uniqueness checks must only consider `isActive=true` rows.
- Feature module layout under `apps/**/modules/<feature>/` must include:
  - `contracts/`, `dto/`, `entities/`, `helpers/`, `tests/`, `transformers/`, `services/`.
- Controllers must only use DTOs and call services (no repositories/raw queries in controllers).
- Cross-service DTOs must live in `libs/contracts/src/**` and be imported via `@contracts/*`.
- Feature modules must not import other feature module internals; use service boundaries.
- Controller methods must enforce permissions unless explicitly `@Public()`.
- Controller methods must use validated DTOs and return response DTOs (never entities directly).
- Swagger must use shared `setupSwagger` from `@common/utils`.
- Swagger must be protected by `SWAGGER_PROTECT`, `SWAGGER_USER`, and `SWAGGER_PASSWORD` in all services.
- Request/response DTOs must be fully documented with `@ApiProperty` / `@ApiPropertyOptional`.
- Controllers must declare Swagger contracts via `@ApiBody`, `@ApiQuery`, `@ApiParam`, and `@ApiResponse`.
- Max line length: 120 characters.

## Backend File Naming (Strict For New Or Renamed Files)
- Use English file and folder names only.
- Use lowercase kebab-case for filenames and folders.
- Use explicit suffixes by role:
  - `*.controller.ts`, `*.module.ts`, `*.entity.ts`, `*.dto.ts`, `*.transformer.ts`, `*.helper.ts`, `*.service.ts`.
- For split business logic services, use operation names:
  - `<feature>-base.service.ts`,
  - `<feature>-create.service.ts`,
  - `<feature>-find-all.service.ts`,
  - `<feature>-find-one.service.ts`,
  - `<feature>-update.service.ts`,
  - `<feature>-delete.service.ts`.

## Microservice Template (Strict)
- Each microservice root should expose:
  - `main.ts` bootstrap,
  - `<service>.module.ts` root module,
  - `<service>.controller.ts` health/readiness endpoints.
- Service naming must be English (for example: `receiving`, not local-language aliases).
- When renaming a running service, keep backward-compatible aliases for routes/env vars/scripts until consumers migrate.
- In feature modules, prefer thin facade service + operation services
  (`create/find/update/delete`) when business logic grows.

## Frontend Rules (Strict)
- All text must use `Typography`; avoid raw content tags for user-facing text.
- Do not hardcode text sizing/colors; use design tokens from `libs/ui/src/lib/tokens/design.ts`.
- React component files must be 200 lines or fewer; split large components into folders/subcomponents.
- Shared API logic lives in `libs/api`; app-specific API logic lives in `apps/<app>/src/api`.
- API endpoints must use constants from `libs/api/src/path.ts` (no inline endpoint strings).
- Shared interfaces live in `libs/interfaces` as `.d.ts`; app-specific interfaces live in `apps/<app>/src/interfaces`.
- All user-facing text must go through i18n (`t()` / `<Trans>`); no hardcoded UI strings.
- New locale keys must be added across `en`, `ru`, `uz-Latn`, `uz-Cyrl`.
- New apps/features must be generated via project generators (do not create top-level app/lib folders manually).
