/// <reference types='vitest' />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { federation } from '@module-federation/vite';
import { createTopLevelAppResolve } from '../../vite.shared.mts';

const getRemoteUrl = (port: string, fallbackPort: string) => {
  const envKey = `VITE_REMOTE_${port.replace(/^420/, '')}`;
  const envUrl = process.env[envKey];
  const versionKey = `${envKey}_VERSION`;
  const remoteVersion =
    process.env[versionKey]?.trim() ||
    process.env.VITE_REMOTE_VERSION?.trim() ||
    process.env.VERCEL_GIT_COMMIT_SHA?.trim() ||
    process.env.GITHUB_SHA?.trim() ||
    '';
  const versionSuffix = remoteVersion
    ? `?v=${encodeURIComponent(remoteVersion)}`
    : '';
  const portOrEnv = envUrl ? '' : fallbackPort;
  return envUrl
    ? `${envUrl}/remoteEntry.js${versionSuffix}`
    : `http://localhost:${portOrEnv}/remoteEntry.js${versionSuffix}`;
};

export default defineConfig(() => ({
  root: import.meta.dirname,
  cacheDir: '../../node_modules/.vite/apps/shell',
  // Host shell must use absolute asset paths so hard-refresh on nested routes works.
  base: '/',
  resolve: createTopLevelAppResolve(import.meta.dirname),
  server: {
    port: 4200,
    host: '0.0.0.0',
    origin: 'http://0.0.0.0:4200',
    strictPort: true,
    headers: {
      'Cache-Control': 'no-store',
    },
  },
  preview: {
    port: 4200,
    host: '0.0.0.0',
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
      name: 'shell',
      shareStrategy: 'loaded-first',
      remotes: {
        'main-warehouse': {
          type: 'module',
          name: 'main-warehouse',
          entry: getRemoteUrl('4202', '4202'),
          entryGlobalName: 'main-warehouse',
          shareScope: 'default',
        },
        clients: {
          type: 'module',
          name: 'clients',
          entry: getRemoteUrl('4203', '4203'),
          entryGlobalName: 'clients',
          shareScope: 'default',
        },
        suppliers: {
          type: 'module',
          name: 'suppliers',
          entry: getRemoteUrl('4209', '4209'),
          entryGlobalName: 'suppliers',
          shareScope: 'default',
        },
        workers: {
          type: 'module',
          name: 'workers',
          entry: getRemoteUrl('4204', '4204'),
          entryGlobalName: 'workers',
          shareScope: 'default',
        },
        'core-settings': {
          type: 'module',
          name: 'core-settings',
          entry: getRemoteUrl('4214', '4214'),
          entryGlobalName: 'core-settings',
          shareScope: 'default',
        },
        pos: {
          type: 'module',
          name: 'pos',
          entry: getRemoteUrl('4205', '4205'),
          entryGlobalName: 'pos',
          shareScope: 'default',
        },
        'branch-pos': {
          type: 'module',
          name: 'branch-pos',
          entry: getRemoteUrl('4210', '4210'),
          entryGlobalName: 'branch-pos',
          shareScope: 'default',
        },
        'branch-movements': {
          type: 'module',
          name: 'branch-movements',
          entry: getRemoteUrl('4212', '4212'),
          entryGlobalName: 'branch-movements',
          shareScope: 'default',
        },
        'branch-inventory': {
          type: 'module',
          name: 'branch-inventory',
          entry: getRemoteUrl('4213', '4213'),
          entryGlobalName: 'branch-inventory',
          shareScope: 'default',
        },
        'branch-inspection': {
          type: 'module',
          name: 'branch-inspection',
          entry: getRemoteUrl('4215', '4215'),
          entryGlobalName: 'branch-inspection',
          shareScope: 'default',
        },
        branches: {
          type: 'module',
          name: 'branches',
          entry: getRemoteUrl('4206', '4206'),
          entryGlobalName: 'branches',
          shareScope: 'default',
        },
        'online-shop': {
          type: 'module',
          name: 'online-shop',
          entry: getRemoteUrl('4207', '4207'),
          entryGlobalName: 'online-shop',
          shareScope: 'default',
        },
        inspection: {
          type: 'module',
          name: 'inspection',
          entry: getRemoteUrl('4208', '4208'),
          entryGlobalName: 'inspection',
          shareScope: 'default',
        },
      },
      dts: false,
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
    name: 'shell',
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
