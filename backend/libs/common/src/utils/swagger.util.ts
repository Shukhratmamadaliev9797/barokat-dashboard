import { INestApplication } from '@nestjs/common';
import { DocumentBuilder, OpenAPIObject, SwaggerModule } from '@nestjs/swagger';
import { basicAuthMiddleware } from './basic-auth-middleware';

type SwaggerSetupOptions = {
  path?: string;
  aliases?: string[];
  persistAuthorization?: boolean;
};

type SwaggerConfigOptions = {
  title: string;
  description: string;
  version?: string;
  bearerName?: string;
};

export function buildSwaggerConfig(options: SwaggerConfigOptions): DocumentBuilder {
  const bearerName = options.bearerName ?? 'access-token';
  return new DocumentBuilder()
    .setTitle(options.title)
    .setDescription(options.description)
    .setVersion(options.version ?? '1.0')
    .addBearerAuth(
      {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        in: 'header',
        name: 'Authorization',
        description: 'Use: Bearer <access_token>',
      },
      bearerName,
    )
    .addSecurityRequirements(bearerName);
}

export function createSwaggerDocument(
  app: INestApplication,
  builder: DocumentBuilder,
): OpenAPIObject {
  return SwaggerModule.createDocument(app, builder.build());
}

export function setupSwagger(
  app: INestApplication,
  document: OpenAPIObject,
  options: SwaggerSetupOptions = {},
): void {
  const swaggerProtect =
    (process.env.SWAGGER_PROTECT ?? 'true').toLowerCase() === 'true';
  const swaggerUser = process.env.SWAGGER_USER;
  const swaggerPass = process.env.SWAGGER_PASSWORD;
  const docsPath = options.path ?? 'api/docs';
  const aliasPaths = options.aliases ?? ['api-docs', 'api-json', 'api/docs-json'];

  if (swaggerProtect && (!swaggerUser || !swaggerPass)) {
    console.warn(
      'SWAGGER_PROTECT is true but SWAGGER_USER/PASSWORD missing. Swagger will be disabled.',
    );
  }

  if (!swaggerProtect || (swaggerUser && swaggerPass)) {
    if (swaggerProtect) {
      const guard = basicAuthMiddleware(swaggerUser!, swaggerPass!);
      app.use(`/${docsPath}`, guard);
      for (const alias of aliasPaths) {
        app.use(`/${alias}`, guard);
      }
    }

    SwaggerModule.setup(docsPath, app, document, {
      swaggerOptions: {
        persistAuthorization: options.persistAuthorization ?? true,
      },
    });
  }
}
