import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import type { Request, Response } from 'express';
import { getRequestLocale, translateMessage } from '@common/utils';

@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    const locale = getRequestLocale(request);
    const { status, message, error } = resolveException(exception);
    const localizedMessage = translateMessage(locale, message);
    const payload = {
      statusCode: status,
      message: localizedMessage,
      error,
      path: request.originalUrl || request.url || '',
      timestamp: new Date().toISOString(),
      requestId: readRequestId(request),
    };

    response.status(status).json(payload);
  }
}

function resolveException(exception: unknown): {
  status: number;
  message: string;
  error: string;
} {
  if (exception instanceof HttpException) {
    const status = exception.getStatus();
    const response = exception.getResponse();
    return normalizeHttpException(status, response);
  }

  if (exception instanceof Error) {
    return {
      status: HttpStatus.INTERNAL_SERVER_ERROR,
      message: exception.message || 'common.internalServerError',
      error: exception.name || 'InternalServerError',
    };
  }

  return {
    status: HttpStatus.INTERNAL_SERVER_ERROR,
    message: 'common.internalServerError',
    error: 'InternalServerError',
  };
}

function normalizeHttpException(
  status: number,
  response: unknown,
): { status: number; message: string; error: string } {
  if (typeof response === 'string') {
    return { status, message: response, error: HttpStatus[status] ?? 'Error' };
  }

  if (isRecord(response)) {
    const messageValue = response.message;
    const message = Array.isArray(messageValue)
      ? messageValue.map((entry) => String(entry)).join(', ')
      : typeof messageValue === 'string'
        ? messageValue
        : 'common.requestFailed';

    const error = typeof response.error === 'string'
      ? response.error
      : HttpStatus[status] ?? 'Error';

    return { status, message, error };
  }

  return {
    status,
    message: 'common.requestFailed',
    error: HttpStatus[status] ?? 'Error',
  };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function readRequestId(request: Request): string | undefined {
  const value = request.headers['x-request-id'];
  if (Array.isArray(value)) return value[0];
  if (typeof value === 'string' && value.trim()) return value;
  return undefined;
}
