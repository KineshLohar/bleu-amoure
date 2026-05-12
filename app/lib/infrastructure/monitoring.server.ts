/**
 * MONITORING — Bleu Amoure
 *
 * Stateless monitoring abstraction.
 * Server-only.
 */

import {
    logError,
    logWarn,
  } from './logger.server';
  
  export interface MonitoringContext {
    requestId?: string;
    route?: string;
    userId?: string;
    customerEmail?: string;
    metadata?: Record<string, unknown>;
  }
  
  export function captureException(
    error: unknown,
    context?: MonitoringContext,
  ) {
    logError(
      'Monitoring exception captured',
      error,
      {
        requestId: context?.requestId,
        route: context?.route,
        userId: context?.userId,
        customerEmail: context?.customerEmail,
        metadata: context?.metadata,
      },
    );
  
    /**
     * Future:
     * Sentry.captureException(...)
     */
  }
  
  export function captureMessage(
    message: string,
    context?: MonitoringContext,
  ) {
    logWarn(message, {
      requestId: context?.requestId,
      route: context?.route,
      userId: context?.userId,
      customerEmail: context?.customerEmail,
      metadata: context?.metadata,
    });
  
    /**
     * Future:
     * Sentry.captureMessage(...)
     */
  }