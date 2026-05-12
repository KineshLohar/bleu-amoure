/**
 * SHOPIFY CLIENT — Bleu Amoure
 *
 * Functional Shopify Storefront API abstraction.
 */

import type {HydrogenAppContext} from '~/lib/context';

import {
  logInfo,
  logError,
} from './logger.server';

import {
  captureException,
} from './monitoring.server';

import {
  mapInfrastructureError,
} from './error-mapper.server';

const DEFAULT_TIMEOUT_MS = 10_000;
const DEFAULT_RETRIES = 2;

interface ExecuteOptions {
  timeoutMs?: number;
  retries?: number;
  requestId?: string;
  operation?: string;
}

function timeoutPromise(
  ms: number,
): Promise<never> {
  return new Promise((_, reject) => {
    setTimeout(() => {
      reject(new Error('Shopify request timeout'));
    }, ms);
  });
}

async function executeWithRetry<T>(
  fn: () => Promise<T>,
  retries: number,
): Promise<T> {
  let lastError: unknown;

  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      return await fn();
    } catch (error) {
      lastError = error;

      if (attempt === retries) {
        throw error;
      }
    }
  }

  throw lastError;
}

async function executeShopifyRequest<T>(
  context: HydrogenAppContext,
  type: 'query' | 'mutation',
  document: string,
  variables?: Record<string, unknown>,
  options?: ExecuteOptions,
): Promise<T> {
  const timeoutMs =
    options?.timeoutMs ?? DEFAULT_TIMEOUT_MS;

  const retries =
    options?.retries ?? DEFAULT_RETRIES;

  try {
    logInfo('Shopify API request started', {
      requestId: options?.requestId,
      operation: options?.operation,
      metadata: {type},
    });

    const result = await executeWithRetry(
      async () => {
        const operationPromise =
          type === 'query'
            ? context.storefront.query(document, {
                variables,
              })
            : context.storefront.mutate(document, {
                variables,
              });

        return Promise.race([
          operationPromise,
          timeoutPromise(timeoutMs),
        ]);
      },
      retries,
    );

    logInfo('Shopify API request completed', {
      requestId: options?.requestId,
      operation: options?.operation,
    });

    return result as T;
  } catch (error) {
    logError(
      'Shopify API request failed',
      error,
      {
        requestId: options?.requestId,
        operation: options?.operation,
      },
    );

    captureException(error, {
      requestId: options?.requestId,
      metadata: {
        operation: options?.operation,
        type,
      },
    });

    mapInfrastructureError(error);
  }
}

export async function executeShopifyQuery<T>(
  context: HydrogenAppContext,
  document: string,
  variables?: Record<string, unknown>,
  options?: ExecuteOptions,
): Promise<T> {
  return executeShopifyRequest<T>(
    context,
    'query',
    document,
    variables,
    options,
  );
}

export async function executeShopifyMutation<T>(
  context: HydrogenAppContext,
  document: string,
  variables?: Record<string, unknown>,
  options?: ExecuteOptions,
): Promise<T> {
  return executeShopifyRequest<T>(
    context,
    'mutation',
    document,
    variables,
    options,
  );
}