# Smart City Frontend (Nx + Vite + Module Federation)

This workspace is the scalable frontend foundation for the Smart City program. It provides a host shell, independent remote apps, shared UI primitives, and generators that keep structure consistent as the codebase grows.

## Apps

- `shell`: host app (loads remotes via Module Federation)
- `dashboard`: sample remote app

## Run the apps

```sh
npx nx serve shell
```

```sh
npx nx serve dashboard
```

Then open `http://localhost:4200` to see the shell consuming the dashboard remote.

## Generators (Nest-like workflow)

Create a new micro-frontend app:

```sh
npx nx g ./tools/generators/mf-app --name=analytics --type=remote --port=4202
```

Create a host app with known remotes:

```sh
npx nx g ./tools/generators/mf-app --name=shell --type=host --port=4200 --remotes=dashboard:4201,analytics:4202
```

Create a feature library scaffold:

```sh
npx nx g ./tools/generators/feature --name=alerts
```

## Structure rules (Strict)

- New apps must be created via `npx nx g ./tools/generators/mf-app` only.
- New shared features must be created via `npx nx g ./tools/generators/feature` only.
- Do not create new folders under `apps/` or `libs/` manually.
- If a new project is added manually, add proper tags in `frontend/nx.json` under `projects` or lint will fail.

## i18n rules (Strict)

- All user-facing text must use translations via `t()` or `<Trans>`.
- Shared strings live in `libs/i18n/src/locales/*` under the `common` namespace.
- App-specific strings live in `apps/<app>/src/i18n/locales/*` under the `app` namespace.
- New locales must be added to `en`, `ru`, `uz-Latn`, and `uz-Cyrl`.

## Shared libraries

- `libs/ui`: UI primitives (Panels, Stat tiles, etc.)
- `libs/shared`: non-UI utilities

## Notes

- `example-design` has been moved to `D:\PROJECT\smart-city\frontend_example-design` to avoid Nx graph scanning.
