/// <reference types='vitest' />
import { defineConfig } from 'vite';
import { federation } from '@module-federation/vite';
import react from '@vitejs/plugin-react';
import { createTopLevelAppResolve } from '../../vite.shared.mts';

export default defineConfig(() => ({
  root: import.meta.dirname,
  cacheDir: '../../node_modules/.vite/apps/core-settings',
  base: "./",
  resolve: createTopLevelAppResolve(import.meta.dirname),
  server: {
    port: 4214,
    host: '0.0.0.0',
    origin: 'http://0.0.0.0:4214',
    strictPort: true,
    headers: {
      'Cache-Control': 'no-store',
    },
  },
  preview: {
    port: 4214,
    host: '0.0.0.0',
  },
  plugins: [
    react(),
    federation({
      name: 'core-settings',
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
    name: 'core-settings',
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
