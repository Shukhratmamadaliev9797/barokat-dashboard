# Repository Working Agreements (Frontend)

These instructions apply to all work in this repository and should be followed by any AI agent or developer touching the frontend.

## Typography + Tokens (Strict)

- All text must be rendered with the `Typography` component.
- Do not use raw text elements (`p`, `span`, `h1`-`h6`, `label`, `a`, etc.) for content.
- Do not set custom font sizes, font families, or text colors inline or via classes.
- Colors must come from the design tokens only (`libs/ui/src/lib/tokens/design.ts`) via CSS variables or token exports.

## Component Size Limit

- Any React component file must be **200 lines or fewer**.
- If a component exceeds 200 lines, create a folder with the same component name and split the logic into smaller components/modules.
- The main component should remain as the entry file in that folder, with supporting subcomponents extracted.

## Usage Saver Mode (Always-On)

- Keep responses concise by default; include only necessary details unless user asks for more.
- Start from user-provided file paths first; avoid broad search unless blocked.
- Initial exploration must stay narrow:
  - open at most 1-3 likely files first,
  - use targeted `rg` with path scopes.
- Exclude generated/large artifacts in searches:
  - `--glob '!**/node_modules/**'`
  - `--glob '!**/dist/**'`
  - `--glob '!**/out-tsc/**'`
  - `--glob '!**/.next/**'`
  - `--glob '!**/*.tsbuildinfo'`
  - `--glob '!**/*.log'`
- Prefer sampled output (`head`, focused `sed` ranges) instead of large raw dumps.
- Do not run full-project lint/typecheck/build by default; run the smallest scoped check for changed files.
- Run full checks only when:
  - user explicitly asks, or
  - change is high-risk and cannot be validated in a narrow scope.

## Mandatory Checks + Permission Gate

- At the end of every task, run `npm run typecheck` and `npm run lint`.
- If there are **any** errors or warnings, fix them immediately before responding.
- If a task explicitly requires colors or font sizes outside the tokens, or requires using regular elements instead of `Typography`, ask for permission before proceeding.

## API + Interfaces (Strict)

- Shared/global API logic must live in `libs/api` (never inside a single app).
- App-specific API logic must live in `apps/<app>/src/api`.
- All API endpoints must use `libs/api/src/path.ts` constants (no inline URL strings in API files).
- Shared request/response types must live in `libs/interfaces` as `.d.ts` files.
- App-specific request/response types must live in `apps/<app>/src/interfaces` as `.d.ts` files.
- Naming convention is singular for API and interface folders/types (e.g., `user`, not `users`).

## i18n (Strict)

- All user-facing text must use translations via the i18n `t()` function or `<Trans>` component.
- Do not hardcode user-facing strings in components, schemas, or configs.
- Shared strings live in `libs/i18n/src/locales/*` under the `common` namespace.
- App-specific strings live in `apps/<app>/src/i18n/locales/*` under the `app` namespace.
- New locales must be added to all four files: `en`, `ru`, `uz-Latn`, `uz-Cyrl`.

## Structure Creation (Strict)

- New apps must be created with `npx nx g ./tools/generators/mf-app` only.
- New shared features must be created with `npx nx g ./tools/generators/feature` only.
- Do not create new top-level folders under `apps/` or `libs/` by hand.
- If a new project is added manually for any reason, you must add proper tags in `frontend/nx.json` under `projects` to satisfy module boundaries.
