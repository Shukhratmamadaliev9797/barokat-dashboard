# PROJECT MAP

- .vscode/ - editor settings
- apps/ - Nx applications
- apps/shell/ - host shell app (React Router + Vite)
- apps/dashboard/ - remote dashboard app (React Router + Vite)
- apps/\*-e2e/ - Playwright e2e projects
- libs/ - shared libraries
- libs/ui/ - shared UI primitives
- libs/shared/ - shared non-UI utilities
- libs/store/ - shared Redux store utilities
- libs/api/ - shared RTK Query base API + paths
- libs/interfaces/ - shared request/response .d.ts types
- tools/generators/ - workspace generators (mf-app, feature)
- nx.json - Nx workspace configuration
- tsconfig.base.json - base TypeScript config
- package.json - workspace scripts and deps
- example-design/ - reference UI styles (scanned for typography)

Frontend entrypoints

- apps/shell/src/main.tsx - shell bootstrap
- apps/shell/src/app/app.tsx - shell layout/routes
- apps/dashboard/src/main.tsx - dashboard bootstrap
- apps/dashboard/src/app/app.tsx - dashboard layout/routes

Env/config

- apps/\*/vite.config.mts
- apps/\*/tailwind.config.js
- apps/\*/postcss.config.js

Notes

- example-design/ is a reference UI package and not part of runtime apps.
