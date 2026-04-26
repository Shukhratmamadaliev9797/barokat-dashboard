import { Logger } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { DataSource } from 'typeorm';
import { AppModule } from '../app.module';

const TABLES = [
  '"permission_role"',
  '"permission"',
  '"role"',
  '"user"',
];

async function wipeDatabase() {
  const logger = new Logger('DbWipe');
  const app = await NestFactory.createApplicationContext(AppModule, {
    logger: ['error', 'warn'],
  });

  try {
    const dataSource = app.get(DataSource);
    const runner = dataSource.createQueryRunner();
    await runner.connect();
    await runner.startTransaction();
    try {
      await runner.query(
        `TRUNCATE TABLE ${TABLES.join(', ')} RESTART IDENTITY CASCADE`,
      );
      await runner.commitTransaction();
      logger.log('Database tables truncated successfully');
    } catch (error) {
      await runner.rollbackTransaction();
      throw error;
    } finally {
      await runner.release();
    }
  } finally {
    await app.close();
  }
}

wipeDatabase()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error('Failed to wipe database tables', error);
    process.exit(1);
  });
