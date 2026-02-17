import axios, { AxiosError, type InternalAxiosRequestConfig } from 'axios';
import { API_BASE_URL } from '@/lib/constants';
import type { ApiResponse } from '@/types/api.types';
import { normalizeApiError } from '@/lib/errors/normalize-api-error';

// Create axios instance with default config
export const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000, // 30 seconds
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true, // Important for HTTP-only cookies
});

// Request interceptor
axiosInstance.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    // You can add additional headers here if needed
    return config;
  },
  (error: AxiosError) => {
    return Promise.reject(error);
  }
);

// Flag to prevent infinite refresh loops
let isRefreshing = false;
// Queue for requests that fail while refreshing
let failedQueue: Array<{
  resolve: (value?: unknown) => void;
  reject: (reason?: any) => void;
}> = [];

// Process the queue after refresh attempt
const processQueue = (error: any, token: any = null) => {
  failedQueue.forEach((prom) => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(token);
    }
  });

  failedQueue = [];
};

// Response interceptor
axiosInstance.interceptors.response.use(
  (response) => {
    const apiResponse = response.data as ApiResponse<any>;

    if (apiResponse && typeof apiResponse === 'object' && 'data' in apiResponse && 'error' in apiResponse) {
      if (apiResponse.error) {
        return Promise.reject({
          ...apiResponse.error,
          statusCode: response.status,
        });
      }
      return apiResponse.data;
    }

    return response.data;
  },
  async (error: AxiosError<ApiResponse<any>>) => {
    const originalRequest = error.config as InternalAxiosRequestConfig & { _retry?: boolean; _skipAuthRefresh?: boolean };

    // Skip auth refresh/redirect logic if explicitly requested
    if (originalRequest?._skipAuthRefresh) {
      return Promise.reject(normalizeApiError(error));
    }

    // Handle 401 Unauthorized or 403 Forbidden (sometimes used for expired tokens)
    if ((error.response?.status === 401 || error.response?.status === 403) && !originalRequest._retry) {

      // If the failed request IS the refresh request, we must redirect to login
      if (originalRequest.url?.includes('/customer-auth/refresh')) {
        if (!window.location.pathname.includes('/login')) {
          window.location.href = '/login';
        }
        return Promise.reject(normalizeApiError(error));
      }

      // If we are already refreshing, queue this request
      if (isRefreshing) {
        return new Promise(function (resolve, reject) {
          failedQueue.push({ resolve, reject });
        })
          .then(() => {
            return axiosInstance(originalRequest);
          })
          .catch((err) => {
            return Promise.reject(err);
          });
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        // Attempt to refresh
        await axiosInstance.post('/customer-auth/refresh');

        // On success, process queue and retry original
        processQueue(null);
        isRefreshing = false;
        return axiosInstance(originalRequest);
      } catch (refreshError) {
        // On failure, reject all queued requests and redirect
        processQueue(refreshError, null);
        isRefreshing = false;

        if (!window.location.pathname.includes('/login')) {
          window.location.href = '/login';
        }
        return Promise.reject(normalizeApiError(refreshError));
      }
    }

    // Handle other errors
    return Promise.reject(normalizeApiError(error));
  }
);

export default axiosInstance;
