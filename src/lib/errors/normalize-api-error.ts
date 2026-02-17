import type { AxiosError } from 'axios';
import type { ApiError, ApiResponse } from '@/types/api.types';

export interface NormalizedApiError extends ApiError {
  statusCode?: number;
}

function hasMessage(value: unknown): value is { message: string } {
  return (
    !!value &&
    typeof value === 'object' &&
    typeof (value as { message?: unknown }).message === 'string'
  );
}

function toNormalizedApiError(value: unknown): NormalizedApiError | null {
  if (!hasMessage(value)) {
    return null;
  }

  const maybeApiError = value as ApiError;

  return {
    ...maybeApiError,
    messageKey: maybeApiError.messageKey || maybeApiError.key || 'UNKNOWN_ERROR',
  };
}

export function normalizeApiError(error: unknown): NormalizedApiError {
  const directError = toNormalizedApiError(error);
  if (directError) {
    return directError;
  }

  const axiosError = error as AxiosError<ApiResponse<unknown>>;
  const apiError = axiosError?.response?.data?.error;
  const normalizedFromResponse = toNormalizedApiError(apiError);

  if (normalizedFromResponse) {
    return {
      ...normalizedFromResponse,
      statusCode: axiosError.response?.status,
    };
  }

  const fallbackError = axiosError as { message?: string };

  if (fallbackError.message === 'Network Error') {
    return {
      messageKey: 'NETWORK_ERROR',
      message: 'Network error',
    };
  }

  return {
    messageKey: 'UNKNOWN_ERROR',
    message: fallbackError.message || 'Unknown error',
  };
}
