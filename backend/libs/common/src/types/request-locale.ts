import type { SupportedLocale } from '@common/utils';

declare module 'express-serve-static-core' {
  interface Request {
    locale?: SupportedLocale;
  }
}

export {};
