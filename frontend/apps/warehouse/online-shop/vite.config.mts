/// <reference types='vitest' />
import { defineConfig } from 'vite';
import { federation } from '@module-federation/vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';

const patchMfRuntimeInitNamedImport = () => ({
  name: 'patch-mf-runtime-init-named-import',
  enforce: 'post' as const,
  transform(code: string, id: string) {
    if (!id.includes('virtual:mf-REMOTE_ENTRY_ID')) return null;

    const runtimeInitImportPattern =
      /^\s*import\s*\{[^}]*initResolve[^}]*\}\s*from\s*(["'][^"']+runtimeInit[^"']+["']);?/m;
    const match = code.match(runtimeInitImportPattern);
    if (!match) return null;

    const importSource = match[1];
    const replacement = [
      `const __mfRuntimeInitImportId = ${importSource};`,
      'const __mfRuntimeInitGlobalKey = "__mf_init__" + __mfRuntimeInitImportId + "__";',
      'if (!globalThis[__mfRuntimeInitGlobalKey]) {',
      '  let initResolve, initReject;',
      '  const initPromise = new Promise((re, rj) => {',
      '    initResolve = re;',
      '    initReject = rj;',
      '  });',
      '  globalThis[__mfRuntimeInitGlobalKey] = {',
      '    initPromise,',
      '    initResolve,',
      '    initReject,',
      '  };',
      '}',
      'const { initResolve } = globalThis[__mfRuntimeInitGlobalKey];',
    ].join('\n');

    return code.replace(runtimeInitImportPattern, replacement);
  },
});

export default defineConfig(() => ({
  root: import.meta.dirname,
  cacheDir: '../../../node_modules/.vite/apps/warehouse/online-shop',
  base: "./",
  resolve: {
    alias: {
      '@frontend-nx2/shared': path.resolve(
        import.meta.dirname,
        '../../../libs/shared/src/index.ts',
      ),
      '@frontend-nx2/store': path.resolve(
        import.meta.dirname,
        '../../../libs/store/src/index.ts',
      ),
      '@frontend-nx2/ui': path.resolve(
        import.meta.dirname,
        '../../../libs/ui/src/index.ts',
      ),
      '@frontend-nx2/api': path.resolve(
        import.meta.dirname,
        '../../../libs/api/src/index.ts',
      ),
      '@frontend-nx2/i18n': path.resolve(
        import.meta.dirname,
        '../../../libs/i18n/src/index.ts',
      ),
    },
    dedupe: ['react', 'react-dom', 'react-router', 'react-router-dom'],
  },
  server: {
    port: 4207,
    host: '0.0.0.0',
    origin: 'http://0.0.0.0:4207',
    strictPort: true,
    headers: {
      'Cache-Control': 'no-store',
    },
  },
  preview: {
    port: 4207,
    host: '0.0.0.0',
    strictPort: true,
  },
  optimizeDeps: {
    include: [
      '@radix-ui/react-dropdown-menu',
      '@radix-ui/react-popover',
      'clsx',
      'date-fns',
      'html-parse-stringify',
      'i18next',
      'property-expr',
      'react-day-picker',
      'react-i18next',
      'react-redux',
      'tailwind-merge',
      'tiny-case',
      'toposort',
      'use-sync-external-store/with-selector',
      'void-elements',
      'yup',
    ],
  },
  plugins: [
    react(),
    federation({
      name: 'online-shop',
      filename: 'remoteEntry.js',
      dts: false,
      exposes: {
        './RemoteApp': './src/app/remote-entry.tsx',
      },
      shared: ['react', 'react-dom', 'react-router', 'react-router-dom'],
    }),
    patchMfRuntimeInitNamedImport(),
  ],
  // Uncomment this if you are using workers.
  // worker: {
  //  plugins: [],
  // },
  build: {
    outDir: './dist',
    emptyOutDir: true,
    reportCompressedSize: true,
    commonjsOptions: {
      transformMixedEsModules: true,
    },
  },
  test: {
    name: 'online-shop',
    watch: false,
    globals: true,
    environment: 'jsdom',
    include: ['{src,tests}/**/*.{test,spec}.{js,mjs,cjs,ts,mts,cts,jsx,tsx}'],
    reporters: ['default'],
    coverage: {
      reportsDirectory: './test-output/vitest/coverage',
      provider: 'v8' as const,
    },
  },
}));
