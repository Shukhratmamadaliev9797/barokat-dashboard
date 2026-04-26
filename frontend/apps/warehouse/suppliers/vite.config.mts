/// <reference types='vitest' />
import { defineConfig } from 'vite';
import { federation } from '@module-federation/vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';

export default defineConfig(() => ({
  root: import.meta.dirname,
  cacheDir: '../../../node_modules/.vite/apps/warehouse/suppliers',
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
    port: 4209,
    host: '0.0.0.0',
    origin: 'http://0.0.0.0:4209',
    strictPort: true,
  },
  preview: {
    port: 4209,
    host: '0.0.0.0',
    strictPort: true,
  },
  optimizeDeps: {
    include: [
      '@radix-ui/react-popover',
      'react-day-picker',
      'date-fns',
      'clsx',
      'tailwind-merge',
    ],
  },
  plugins: [
    react(),
    federation({
      name: 'suppliers',
      filename: 'remoteEntry.js',
      dts: false,
      exposes: {
        './RemoteApp': './src/app/remote-entry.tsx',
      },
      shared: ['react', 'react-dom', 'react-router', 'react-router-dom'],
    }),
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
    name: 'suppliers',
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
