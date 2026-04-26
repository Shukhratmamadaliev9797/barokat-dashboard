import type { ConfigService } from '@nestjs/config';
import type { JwtService } from '@nestjs/jwt';

export type CachedInternalToken = {
  value: string;
  expiresAt: number;
};

export function getOrCreateInternalToken(params: {
  config: ConfigService;
  jwt: JwtService;
  cachedToken?: CachedInternalToken;
}): CachedInternalToken | undefined {
  const { config, jwt, cachedToken } = params;
  const secret = config.get<string>('INTERNAL_SERVICE_SECRET', {
    infer: true,
  });
  if (!secret) return undefined;

  const now = Date.now();
  if (cachedToken && cachedToken.expiresAt > now) {
    return cachedToken;
  }

  const issuer = config.get<string>('INTERNAL_SERVICE_ISSUER', {
    infer: true,
  });
  const audience = config.get<string>('INTERNAL_SERVICE_AUDIENCE', {
    infer: true,
  });
  const expiresIn = 60;
  const token = jwt.sign(
    { sub: 'gateway', svc: 'gateway' },
    {
      secret,
      issuer,
      audience,
      expiresIn,
    },
  );

  return {
    value: token,
    expiresAt: now + expiresIn * 1000 - 5000,
  };
}

