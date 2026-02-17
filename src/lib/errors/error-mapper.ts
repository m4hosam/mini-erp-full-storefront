/**
 * Error Code Mapper
 *
 * Maps backend error codes to user-friendly messages with i18n support.
 * Provides centralized error handling for consistent error display across the app.
 */

import type { TFunction } from 'i18next';
import type { NormalizedApiError } from '@/lib/errors/normalize-api-error';

/**
 * Mapped error with user-friendly message
 */
export interface MappedError {
  title: string;
  message: string;
  code?: string;
  severity: 'error' | 'warning' | 'info';
}

/**
 * Map error code to i18n key
 */
const STATUS_FALLBACK_KEYS: Record<number, string> = {
  400: 'VALIDATION_ERROR',
  401: 'INVALID_CREDENTIALS',
  403: 'FORBIDDEN',
  404: 'NOT_FOUND',
  409: 'CONFLICT_ERROR',
  500: 'INTERNAL_SERVER_ERROR',
};

const SEVERITY_BY_KEY: Record<string, 'error' | 'warning' | 'info'> = {
  VALIDATION_ERROR: 'warning',
  CONFLICT_ERROR: 'warning',
};

/**
 * Map API error to user-friendly error message
 *
 * @param error - Error object from API or generic Error
 * @param t - i18next translation function
 * @returns Mapped error with localized messages
 */
export function mapError(error: NormalizedApiError, t: TFunction): MappedError {
  const statusKey = error.statusCode ? STATUS_FALLBACK_KEYS[error.statusCode] : undefined;
  const resolvedKey = error.messageKey || statusKey || 'UNKNOWN_ERROR';
  const severity = SEVERITY_BY_KEY[resolvedKey] ?? 'error';
  const interpolationValues =
    error.details && typeof error.details === 'object' ? error.details : undefined;

  return {
    title: t(`errors.${resolvedKey}.title`, {
      ns: 'common',
      defaultValue: t('errors.generic.title', { ns: 'common', defaultValue: 'Error' }),
    }),
    message: t(`errors.${resolvedKey}.message`, {
      ns: 'common',
      defaultValue: error.message || t('errors.generic.message', {
        ns: 'common',
        defaultValue: 'An unexpected error occurred. Please try again.',
      }),
      ...(interpolationValues ?? {}),
    }),
    code: resolvedKey,
    severity,
  };
}

/**
 * Extract validation errors from API response
 *
 * @param error - Error object from API
 * @returns Object with field names as keys and error messages as values
 */
export function extractValidationErrors(error: NormalizedApiError): Record<string, string> | null {
  if (error.messageKey !== 'VALIDATION_ERROR') {
    return null;
  }

  const details = error.details;
  if (!details || typeof details !== 'object') {
    return null;
  }

  const rawFields =
    (details as Record<string, any>).fields ??
    (details as Record<string, any>).errors ??
    details;

  if (!rawFields || typeof rawFields !== 'object') {
    return null;
  }

  const validationErrors: Record<string, string> = {};
  Object.entries(rawFields as Record<string, string[] | string>).forEach(([field, messages]) => {
    if (Array.isArray(messages) && messages.length > 0) {
      validationErrors[field] = messages[0];
    } else if (typeof messages === 'string') {
      validationErrors[field] = messages;
    }
  });

  return Object.keys(validationErrors).length > 0 ? validationErrors : null;
}
