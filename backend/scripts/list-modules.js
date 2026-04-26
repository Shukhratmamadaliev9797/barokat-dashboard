#!/usr/bin/env node
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');

const sections = [
  {
    label: 'Parent API modules',
    resolver: () =>
      listDirs(path.join(root, 'apps', 'src', 'modules')).map((name) => ({
        name,
        path: `apps/src/modules/${name}`,
      })),
  },
  {
    label: 'Microservices',
    resolver: () => {
      const servicesDir = path.join(root, 'apps', 'microservices');
      return listDirs(servicesDir).map((service) => ({
        name: service,
        modules: listDirs(path.join(servicesDir, service, 'src', 'modules')).map(
          (feature) => ({
            name: feature,
            path: `apps/microservices/${service}/src/modules/${feature}`,
          }),
        ),
      }));
    },
  },
  {
    label: 'Shared libraries',
    resolver: () => [
      { name: 'common', path: 'libs/common/src' },
      { name: 'access-control', path: 'libs/access-control/src' },
    ],
  },
];

function listDirs(dirPath) {
  if (!fs.existsSync(dirPath)) return [];
  return fs
    .readdirSync(dirPath, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort();
}

function printSection(label, items) {
  console.log(`\n=== ${label} ===`);
  if (items.length === 0) {
    console.log('  (none)');
    return;
  }
  for (const item of items) {
    if (item.modules) {
      console.log(`- ${item.name}`);
      for (const feature of item.modules) {
        console.log(`    • ${feature.name} -> ${feature.path}`);
      }
    } else {
      console.log(`- ${item.name} -> ${item.path}`);
    }
  }
}

sections.forEach(({ label, resolver }) => {
  try {
    const data = resolver();
    printSection(label, data);
  } catch (error) {
    console.error(`Failed to list ${label}:`, error.message);
  }
});
