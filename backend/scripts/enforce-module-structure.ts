import fs from 'fs';
import path from 'path';

const repoRoot = path.join(__dirname, '..');
const allowedDirs = [
  path.join(repoRoot, 'apps', 'src', 'modules'),
  path.join(repoRoot, 'apps', 'gateway', 'src', 'modules'),
];

const requiredFolders = [
  'contracts',
  'dto',
  'entities',
  'helpers',
  'services',
  'tests',
  'transformers',
];

const blockedFiles = new Set([
  'controller.ts',
  'module.ts',
  'service.ts',
  'controller.js',
  'module.js',
  'service.js',
]);

function hasRequiredFolders(modulePath: string): boolean {
  return requiredFolders.every((folder) =>
    fs.existsSync(path.join(modulePath, folder)),
  );
}

function validateModules(baseDir: string): string[] {
  if (!fs.existsSync(baseDir)) return [];
  return fs
    .readdirSync(baseDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => path.join(baseDir, entry.name))
    .filter((dir) => !hasRequiredFolders(dir));
}

function hasLooseFiles(baseDir: string): string[] {
  if (!fs.existsSync(baseDir)) return [];
  const files = fs
    .readdirSync(baseDir, { withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => entry.name);
  return files.filter((file) => blockedFiles.has(file));
}

const failures: string[] = [];
for (const dir of allowedDirs) {
  failures.push(...validateModules(dir));
}

const looseFiles: string[] = [];
for (const dir of allowedDirs) {
  looseFiles.push(...hasLooseFiles(dir).map((file) => path.join(dir, file)));
}

if (failures.length > 0) {
  console.error('Module structure enforcement failed. Missing required folders:');
  for (const failure of failures) {
    console.error(`- ${path.relative(repoRoot, failure)}`);
  }
  process.exit(1);
}

if (looseFiles.length > 0) {
  console.error('Module structure enforcement failed. Loose files in modules root:');
  for (const file of looseFiles) {
    console.error(`- ${path.relative(repoRoot, file)}`);
  }
  process.exit(1);
}

console.log('Module structure enforcement passed.');
