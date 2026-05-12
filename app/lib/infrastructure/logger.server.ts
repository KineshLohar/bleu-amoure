/**
 * LOGGER — Bleu Amoure
 *
 * Functional structured logger.
 * Server-only.
 */

export type LogLevel =
  | 'debug'
  | 'info'
  | 'warn'
  | 'error';

export interface LogContext {
  requestId?: string;
  userId?: string;
  customerEmail?: string;
  route?: string;
  operation?: string;
  metadata?: Record<string, unknown>;
}

interface LogPayload {
  timestamp: string;
  level: LogLevel;
  message: string;
  context?: LogContext;
  error?: {
    name: string;
    message: string;
    stack?: string;
  };
}

function isProduction(): boolean {
  return process.env.NODE_ENV === 'production';
}

function serializeError(error: unknown) {
  if (!(error instanceof Error)) return undefined;

  return {
    name: error.name,
    message: error.message,
    stack: error.stack,
  };
}

function safeStringify(payload: LogPayload): string {
  try {
    return JSON.stringify(payload);
  } catch {
    return JSON.stringify({
      timestamp: new Date().toISOString(),
      level: 'error',
      message: 'Logger serialization failure',
    });
  }
}

function writeLog(
  level: LogLevel,
  payload: LogPayload,
) {
  const output = safeStringify(payload);

  switch (level) {
    case 'debug':
      if (!isProduction()) console.debug(output);
      break;

    case 'info':
      console.info(output);
      break;

    case 'warn':
      console.warn(output);
      break;

    case 'error':
      console.error(output);
      break;
  }
}

function buildPayload(
  level: LogLevel,
  message: string,
  context?: LogContext,
  error?: unknown,
): LogPayload {
  return {
    timestamp: new Date().toISOString(),
    level,
    message,
    context,
    error: serializeError(error),
  };
}

export function logDebug(
  message: string,
  context?: LogContext,
) {
  writeLog(
    'debug',
    buildPayload('debug', message, context),
  );
}

export function logInfo(
  message: string,
  context?: LogContext,
) {
  writeLog(
    'info',
    buildPayload('info', message, context),
  );
}

export function logWarn(
  message: string,
  context?: LogContext,
) {
  writeLog(
    'warn',
    buildPayload('warn', message, context),
  );
}

export function logError(
  message: string,
  error?: unknown,
  context?: LogContext,
) {
  writeLog(
    'error',
    buildPayload('error', message, context, error),
  );
}