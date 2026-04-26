import path from 'node:path';

const workspaceLibEntries = {
  '@frontend-nx2/shared': 'libs/shared/src/index.ts',
  '@frontend-nx2/store': 'libs/store/src/index.ts',
  '@frontend-nx2/ui': 'libs/ui/src/index.ts',
  '@frontend-nx2/api': 'libs/api/src/index.ts',
  '@frontend-nx2/i18n': 'libs/i18n/src/index.ts',
} as const;

const createWorkspaceResolve = (
  appDir: string,
  frontendRootRelativePath: string,
  extraDedupe: string[] = [],
) => {
  const frontendRoot = path.resolve(appDir, frontendRootRelativePath);

  return {
    alias: Object.fromEntries(
      Object.entries(workspaceLibEntries).map(([alias, relativeEntry]) => [
        alias,
        path.resolve(frontendRoot, relativeEntry),
      ]),
    ),
    dedupe: [
      'react',
      'react-dom',
      'react-router',
      'react-router-dom',
      ...extraDedupe,
    ],
  };
};

export const createTopLevelAppResolve = (
  appDir: string,
  extraDedupe: string[] = [],
) => createWorkspaceResolve(appDir, '../..', extraDedupe);

export const createNestedAppResolve = (
  appDir: string,
  extraDedupe: string[] = [],
) => createWorkspaceResolve(appDir, '../../..', extraDedupe);
