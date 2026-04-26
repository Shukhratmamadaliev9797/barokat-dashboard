"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const common_1 = require("@nestjs/common");
const core_1 = require("@nestjs/core");
const swagger_1 = require("@nestjs/swagger");
const cookie_parser_1 = __importDefault(require("cookie-parser"));
const express = __importStar(require("express"));
const path_1 = require("path");
const utils_1 = require("../../libs/common/src/utils");
const app_module_1 = require("./app.module");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule, {
        logger: ['error', 'warn', 'log', 'debug'],
    });
    app.use('/uploads', express.static((0, path_1.join)(process.cwd(), 'uploads')));
    app.use((0, cookie_parser_1.default)());
    const env = process.env.CORS_ORIGIN ?? '';
    const allowedOrigins = env
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
    if (allowedOrigins.length === 0) {
        console.warn('CORS is not enabled because CORS_ORIGIN is empty. Cross-origin browser requests will be blocked by default.');
    }
    app.enableCors({
        origin: allowedOrigins.length > 0 ? allowedOrigins : false,
        credentials: true,
        methods: ['GET', 'HEAD', 'PUT', 'PATCH', 'POST', 'DELETE', 'OPTIONS'],
        allowedHeaders: [
            'Content-Type',
            'Authorization',
            'Accept',
            'X-Requested-With',
            'Origin',
        ],
        exposedHeaders: ['Content-Disposition'],
    });
    const swaggerProtect = (process.env.SWAGGER_PROTECT ?? 'true').toLowerCase() === 'true';
    const swaggerUser = process.env.SWAGGER_USER;
    const swaggerPass = process.env.SWAGGER_PASSWORD;
    if (swaggerProtect && (!swaggerUser || !swaggerPass)) {
        console.warn('SWAGGER_PROTECT is true but SWAGGER_USER/PASSWORD missing. Swagger will be disabled.');
    }
    else {
        if (swaggerProtect) {
            const guard = (0, utils_1.basicAuthMiddleware)(swaggerUser, swaggerPass);
            app.use('/api/docs', guard);
            app.use('/api-docs', guard);
            app.use('/api-json', guard);
            app.use('/api/docs-json', guard);
        }
        const config = new swagger_1.DocumentBuilder()
            .setTitle('Smart City Backend')
            .setDescription('Smart City backend API documentation')
            .setVersion('1.0')
            .addBearerAuth({
            type: 'http',
            scheme: 'bearer',
            bearerFormat: 'JWT',
            in: 'header',
            name: 'Authorization',
            description: 'Use: Bearer <access_token>',
        }, 'access-token')
            .addSecurityRequirements('access-token')
            .build();
        const document = swagger_1.SwaggerModule.createDocument(app, config);
        swagger_1.SwaggerModule.setup('api/docs', app, document, {
            swaggerOptions: { persistAuthorization: true },
        });
    }
    await app.init();
    (0, utils_1.printEntities)(app);
    app.useGlobalPipes(new common_1.ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
    }));
    const port = Number(process.env.PORT ?? 5000);
    await app.listen(port);
}
bootstrap()
    .then(() => {
    console.log(`Application is running on: ${process.env.PORT ?? 5000}`);
})
    .catch((error) => {
    console.error('Error during application bootstrap:', error);
});
//# sourceMappingURL=main.js.map