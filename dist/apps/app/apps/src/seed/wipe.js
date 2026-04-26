"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const common_1 = require("@nestjs/common");
const core_1 = require("@nestjs/core");
const typeorm_1 = require("typeorm");
const app_module_1 = require("../app.module");
const TABLES = [
    '"user_roles"',
    '"role_permissions"',
    '"permissions"',
    '"roles"',
    '"user"',
];
async function wipeDatabase() {
    const logger = new common_1.Logger('DbWipe');
    const app = await core_1.NestFactory.createApplicationContext(app_module_1.AppModule, {
        logger: ['error', 'warn'],
    });
    try {
        const dataSource = app.get(typeorm_1.DataSource);
        const runner = dataSource.createQueryRunner();
        await runner.connect();
        await runner.startTransaction();
        try {
            await runner.query(`TRUNCATE TABLE ${TABLES.join(', ')} RESTART IDENTITY CASCADE`);
            await runner.commitTransaction();
            logger.log('Database tables truncated successfully');
        }
        catch (error) {
            await runner.rollbackTransaction();
            throw error;
        }
        finally {
            await runner.release();
        }
    }
    finally {
        await app.close();
    }
}
wipeDatabase()
    .then(() => process.exit(0))
    .catch((error) => {
    console.error('Failed to wipe database tables', error);
    process.exit(1);
});
//# sourceMappingURL=wipe.js.map