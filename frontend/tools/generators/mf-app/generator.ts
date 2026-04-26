import { Tree, formatFiles, names, updateJson } from '@nx/devkit';
import { applicationGenerator, setupTailwindGenerator } from '@nx/react';

export interface MfAppSchema {
  name: string;
  type?: 'host' | 'remote';
  port?: number;
  remotes?: string;
}

const sharedDeps = ['react', 'react-dom', 'react-router', 'react-router-dom'];

function ensureTailwindStyles(tree: Tree, stylePath: string) {
  if (!tree.exists(stylePath)) {
    return;
  }

  const content = tree.read(stylePath, 'utf-8');
  if (!content || content.includes('@tailwind')) {
    return;
  }

  const next = `@tailwind base;\n@tailwind components;\n@tailwind utilities;\n\n@layer base {\n  html {\n    font-family: "Space Grotesk", system-ui, sans-serif;\n  }\n\n  body {\n    @apply bg-slate-950 text-slate-100;\n  }\n}\n`;

  tree.write(stylePath, next);
}

function parseRemotes(remotes?: string) {
  if (!remotes) return [] as Array<{ name: string; port: number }>;
  return remotes
    .split(',')
    .map((entry) => entry.trim())
    .filter(Boolean)
    .map((entry, index) => {
      const [name, portText] = entry.split(':').map((part) => part.trim());
      const port = portText ? Number(portText) : 4201 + index;
      return { name, port };
    })
    .filter((entry) => entry.name);
}

function addFederationToViteConfig(
  tree: Tree,
  vitePath: string,
  configSnippet: string,
  port: number,
) {
  if (!tree.exists(vitePath)) return;

  const content = tree.read(vitePath, 'utf-8') ?? '';
  const withImport = content.includes('@module-federation/vite')
    ? content
    : content.replace(
        "import { defineConfig } from 'vite';",
        "import { defineConfig } from 'vite';\nimport { federation } from '@module-federation/vite';",
      );

  const withPorts = withImport
    .replace(
      /port: \d+,\n    host: 'localhost',/g,
      `port: ${port},\n    host: 'localhost',`,
    )
    .replace(
      /preview: {\n    port: \d+,\n    host: 'localhost',/g,
      `preview: {\n    port: ${port},\n    host: 'localhost',`,
    );

  const withPlugins = withPorts.replace(
    'plugins: [react()],',
    `plugins: [\n    react(),\n    ${configSnippet},\n  ],`,
  );

  tree.write(vitePath, withPlugins);
}

export default async function mfAppGenerator(tree: Tree, schema: MfAppSchema) {
  const appName = names(schema.name).fileName;
  const appRoot = `apps/${appName}`;
  const appType = schema.type ?? 'remote';
  const port = schema.port ?? (appType === 'host' ? 4200 : 4201);

  await applicationGenerator(tree, {
    name: appName,
    directory: appRoot,
    bundler: 'vite',
    routing: true,
    useReactRouter: false,
    style: 'css',
    unitTestRunner: 'vitest',
    e2eTestRunner: 'playwright',
    linter: 'eslint',
  });

  updateJson(tree, `${appRoot}/package.json`, (json) => {
    json.nx ??= {};
    json.nx.name = json.nx.name ?? appName;
    json.nx.tags = ['type:app', `scope:${appName}`, `app:${appType}`];
    return json;
  });

  updateJson(tree, 'nx.json', (json) => {
    json.projects ??= {};
    json.projects[appName] = {
      tags: ['type:app', `scope:${appName}`, `app:${appType}`],
    };
    return json;
  });

  await setupTailwindGenerator(tree, { project: appName });

  ensureTailwindStyles(tree, `${appRoot}/styles.css`);

  const federationConfig =
    appType === 'host'
      ? (() => {
          const remotes = parseRemotes(schema.remotes);
          const remotesConfig = remotes
            .map(
              (remote) =>
                `        ${remote.name}: {\n          type: 'module',\n          name: '${remote.name}',\n          entry: 'http://localhost:${remote.port}/remoteEntry.js',\n          entryGlobalName: '${remote.name}',\n          shareScope: 'default',\n        },`,
            )
            .join('\n');

          return `federation({\n      name: '${appName}',\n      remotes: {\n${remotesConfig}\n      },\n      dts: false,\n      shared: ${JSON.stringify(sharedDeps)},\n    })`;
        })()
      : `federation({\n      name: '${appName}',\n      filename: 'remoteEntry.js',\n      dts: false,\n      exposes: {\n        './RemoteApp': './src/app/remote-entry.tsx',\n      },\n      shared: ${JSON.stringify(sharedDeps)},\n    })`;

  addFederationToViteConfig(
    tree,
    `${appRoot}/vite.config.mts`,
    federationConfig,
    port,
  );

  if (appType === 'remote') {
    const remoteEntryPath = `${appRoot}/src/app/remote-entry.tsx`;
    if (!tree.exists(remoteEntryPath)) {
      tree.write(
        remoteEntryPath,
        `import App from './app';\n\nexport default function RemoteEntry() {\n  return <App />;\n}\n`,
      );
    }
  }

  updateJson(tree, 'package.json', (json) => {
    json.devDependencies ??= {};
    if (!json.devDependencies['@module-federation/vite']) {
      json.devDependencies['@module-federation/vite'] = '^1.2.0';
    }
    return json;
  });

  await formatFiles(tree);
}
