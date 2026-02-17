import type { AxiosError } from 'axios';
import type { ApiError, ApiResponse } from '@/types/api.types';

export interface NormalizedApiError extends ApiError {
  statusCode?: number;
}

function isApiError(value: unknown): value is ApiError {
  return (
    !!value &&
    typeof value === 'object' &&
    typeof (value as ApiError).messageKey === 'string' &&
    typeof (value as ApiError).message === 'string'
  );
}

export function normalizeApiError(error: unknown): NormalizedApiError {
  if (isApiError(error)) {
    return error;
  }

  const axiosError = error as AxiosError<ApiResponse<unknown>>;
  const apiError = axiosError?.response?.data?.error;

  if (apiError) {
    return {
      ...apiError,
      statusCode: axiosError.response?.status,
    };
  }

  if ((axiosError as any)?.message === 'Network Error') {
    return {
      messageKey: 'NETWORK_ERROR',
      message: 'Network error',
    };
  }

  return {
    messageKey: 'UNKNOWN_ERROR',
    message: (axiosError as any)?.message || 'Unknown error',
  };
}
