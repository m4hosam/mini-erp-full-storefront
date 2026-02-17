/**
 * Error Handler Hook
 *
 * Provides centralized error handling with toast notifications and i18n support.
 * Use this hook in mutation callbacks for consistent error display.
 */

import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';
import { mapError, extractValidationErrors } from '@/lib/errors/error-mapper';
import { normalizeApiError } from '@/lib/errors/normalize-api-error';

export interface ErrorHandlerOptions {
  /**
   * Custom title for the error toast
   */
  title?: string;

  /**
   * Custom message for the error toast
   */
  message?: string;

  /**
   * Callback function to handle validation errors
   * Useful for setting form errors
   */
  onValidationError?: (errors: Record<string, string>) => void;

  /**
   * Callback function called after error is handled
   */
  onError?: (error: any) => void;

  /**
   * Whether to show toast notification (default: true)
   */
  showToast?: boolean;

  /**
   * Toast duration in milliseconds (default: 5000)
   */
  duration?: number;
}

/**
 * Hook for handling errors with consistent formatting and i18n support
 *
 * @returns Error handler function
 *
 * @example
 * ```tsx
 * const handleError = useErrorHandler();
 *
 * const mutation = useMutation({
 *   mutationFn: api.create,
 *   onError: handleError({
 *     title: 'Failed to create item',
 *     onValidationError: (errors) => {
 *       Object.entries(errors).forEach(([field, message]) => {
 *         form.setError(field, { message });
 *       });
 *     },
 *   }),
 * });
 * ```
 */
export function useErrorHandler() {
  const { t } = useTranslation();

  return (options: ErrorHandlerOptions = {}) => {
    return (error: any) => {
      const {
        title: customTitle,
        message: customMessage,
        onValidationError,
        onError,
        showToast = true,
        duration = 5000,
      } = options;

      const normalizedError = normalizeApiError(error);
      const mappedError = mapError(normalizedError, t);

      // Extract validation errors if present
      const validationErrors = extractValidationErrors(normalizedError);

      // Handle validation errors via callback
      if (validationErrors && onValidationError) {
        onValidationError(validationErrors);
      }

      // Show toast notification
      if (showToast) {
        const toastTitle = customTitle || mappedError.title;
        const toastMessage = customMessage || mappedError.message;

        // Show validation errors in toast if no callback provided
        let description = toastMessage;
        if (validationErrors && !onValidationError) {
          const errorList = Object.entries(validationErrors)
            .map(([field, msg]) => `${field}: ${msg}`)
            .join(', ');
          description = `${toastMessage}\n${errorList}`;
        }

        // Use appropriate toast type based on severity
        switch (mappedError.severity) {
          case 'warning':
            toast.warning(toastTitle, {
              description,
              duration,
            });
            break;
          case 'info':
            toast.info(toastTitle, {
              description,
              duration,
            });
            break;
          case 'error':
          default:
            toast.error(toastTitle, {
              description,
              duration,
            });
            break;
        }
      }

      // Call custom error callback
      if (onError) {
        onError(normalizedError);
      }

      // Log error in development
      if (import.meta.env.DEV) {
        console.error('Error handled:', {
          original: error,
          normalized: normalizedError,
          mapped: mappedError,
          validationErrors,
        });
      }
    };
  };
}

/**
 * Simplified error handler for quick usage
 * Just shows a toast with the error message
 *
 * @example
 * ```tsx
 * const showError = useSimpleErrorHandler();
 *
 * try {
 *   await someAsyncOperation();
 * } catch (error) {
 *   showError(error);
 * }
 * ```
 */
export function useSimpleErrorHandler() {
  const handleError = useErrorHandler();

  return (error: any, title?: string) => {
    handleError({ title })(error);
  };
}
