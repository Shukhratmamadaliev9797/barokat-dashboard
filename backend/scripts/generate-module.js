#!/usr/bin/env node
const fs = require('fs');
const path = require('path');

const appArg = process.argv[2];
const featureArg = process.argv[3];

if (!appArg || !featureArg) {
  console.error('Usage: node scripts/generate-module.js <app|gateway> <feature>');
  process.exit(1);
}

const appRoots = {
  app: path.join(__dirname, '..', 'apps', 'src', 'modules'),
  gateway: path.join(__dirname, '..', 'apps', 'gateway', 'src', 'modules'),
};

const baseDir = appRoots[appArg];
if (!baseDir) {
  console.error(`Unknown app "${appArg}". Use app or gateway.`);
  process.exit(1);
}

const feature = featureArg.trim().replace(/[^a-zA-Z0-9_-]/g, '-');
if (!feature) {
  console.error('Feature name is invalid.');
  process.exit(1);
}

const moduleDir = path.join(baseDir, feature);
if (fs.existsSync(moduleDir)) {
  console.error(`Module already exists: ${moduleDir}`);
  process.exit(1);
}

const folders = [
  'contracts',
  'dto',
  'entities',
  'helpers',
  'services',
  'tests',
  'transformers',
];

fs.mkdirSync(moduleDir, { recursive: true });
for (const folder of folders) {
  fs.mkdirSync(path.join(moduleDir, folder));
}

const pascal = feature
  .split(/[-_]/g)
  .filter(Boolean)
  .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
  .join('');

const className = pascal || 'Feature';

const controllerPath = path.join(moduleDir, `${feature}.controller.ts`);
const modulePath = path.join(moduleDir, `${feature}.module.ts`);
const servicePath = path.join(moduleDir, 'services', `${feature}.service.ts`);
const dtoPath = path.join(moduleDir, 'dto', `${feature}-request.dto.ts`);
const transformerPath = path.join(
  moduleDir,
  'transformers',
  `${feature}.transformer.ts`,
);
const testPath = path.join(moduleDir, 'tests', `${feature}.service.spec.ts`);

fs.writeFileSync(
  controllerPath,
  `import { Controller, Get } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { ${className}Service } from './services/${feature}.service';

@ApiTags('${className}')
@Controller('${feature}')
export class ${className}Controller {
  constructor(private readonly service: ${className}Service) {}

  @Get('health')
  health() {
    return this.service.health();
  }
}
`,
);

fs.writeFileSync(
  modulePath,
  `import { Module } from '@nestjs/common';
import { ${className}Controller } from './${feature}.controller';
import { ${className}Service } from './services/${feature}.service';

@Module({
  controllers: [${className}Controller],
  providers: [${className}Service],
})
export class ${className}Module {}
`,
);

fs.writeFileSync(
  servicePath,
  `import { Injectable } from '@nestjs/common';

@Injectable()
export class ${className}Service {
  health() {
    return {
      status: 'ok',
      service: '${feature}',
      timestamp: new Date().toISOString(),
    };
  }
}
`,
);

fs.writeFileSync(
  dtoPath,
  `import { ApiProperty } from '@nestjs/swagger';

export class ${className}RequestDto {
  @ApiProperty()
  name: string;
}
`,
);

fs.writeFileSync(
  transformerPath,
  `export function to${className}Response<T extends Record<string, unknown>>(value: T) {
  return { ...value };
}
`,
);

fs.writeFileSync(
  testPath,
  `import { ${className}Service } from '../services/${feature}.service';

describe('${className}Service', () => {
  it('health returns ok', () => {
    const service = new ${className}Service();
    const result = service.health();
    expect(result.status).toBe('ok');
  });
});
`,
);

console.log(`Module "${feature}" created at ${moduleDir}`);
