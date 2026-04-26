/// <reference types='vitest' />
import { defineConfig } from 'vite';
import { federation } from '@module-federation/vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';

export default defineConfig(() => ({
  root: import.meta.dirname,
  cacheDir: '../../../node_modules/.vite/apps/warehouse/workers',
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
    port: 4204,
    host: '0.0.0.0',
    origin: 'http://0.0.0.0:4204',
  },
  preview: {
    port: 4204,
    host: '0.0.0.0',
  },
  plugins: [
    react(),
    federation({
      name: 'workers',
      filename: 'remoteEntry.js',
      dts: false,
      exposes: {
        './RemoteApp': './src/app/remote-entry.tsx',
      },
      shared: {
        react: {
          singleton: true,
          strictVersion: true,
          requiredVersion: '^19.0.0',
        },
        'react-dom': {
          singleton: true,
          strictVersion: true,
          requiredVersion: '^19.0.0',
        },
        'react-router': {
          singleton: true,
          strictVersion: true,
          requiredVersion: '6.30.3',
        },
        'react-router-dom': {
          singleton: true,
          strictVersion: true,
          requiredVersion: '6.30.3',
        },
      },
    }),
  ],
  build: {
    outDir: './dist',
    emptyOutDir: true,
    reportCompressedSize: true,
    commonjsOptions: {
      transformMixedEsModules: true,
    },
  },
  test: {
    name: 'workers',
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
