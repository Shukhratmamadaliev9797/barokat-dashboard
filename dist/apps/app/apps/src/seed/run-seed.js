"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const common_1 = require("@nestjs/common");
const app_module_1 = require("../app.module");
const access_control_seeder_1 = require("../modules/access-control/services/access-control.seeder");
async function bootstrap() {
    const logger = new common_1.Logger('SeedRunner');
    const app = await core_1.NestFactory.createApplicationContext(app_module_1.AppModule, {
        logger: ['error', 'warn'],
    });
    try {
        const seeder = app.get(access_control_seeder_1.AccessControlSeeder, { strict: false });
        if (!seeder) {
            throw new Error('AccessControlSeeder provider not found in context');
        }
        await seeder.onModuleInit();
        logger.log('Access-control seed completed');
    }
    finally {
        await app.close();
    }
}
bootstrap()
    .then(() => process.exit(0))
    .catch((error) => {
    console.error('Failed to execute seed runner', error);
    process.exit(1);
});
//# sourceMappingURL=run-seed.js.map