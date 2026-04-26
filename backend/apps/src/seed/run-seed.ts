import { NestFactory } from '@nestjs/core';
import { Logger } from '@nestjs/common';
import { AppModule } from '../app.module';
import { AccessControlSeeder } from '../modules/access-control/services/access-control.seeder';
import { SuperAdminSeeder } from '../modules/access-control/services/super-admin.seeder';

async function bootstrap() {
  const logger = new Logger('SeedRunner');
  const app = await NestFactory.createApplicationContext(AppModule, {
    logger: ['error', 'warn'],
  });

  try {
    const seeder = app.get(AccessControlSeeder, { strict: false });
    if (!seeder) {
      throw new Error('AccessControlSeeder provider not found in context');
    }
    await seeder.ensureRoles();
    await app.get(SuperAdminSeeder).ensureSuperAdmin();
    logger.log('Access-control seed completed');
  } finally {
    await app.close();
  }
}

bootstrap()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error('Failed to execute seed runner', error);
    process.exit(1);
  });
