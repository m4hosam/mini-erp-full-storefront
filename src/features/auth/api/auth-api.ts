import axiosInstance from '@/lib/api/axios-instance';
import type {
  LoginCredentials,
  SignupCredentials,
  AuthResult,
  Customer
} from '../types/auth.types';

export const authApi = {
  /**
   * Login with phone and password
   */
  login: async (credentials: LoginCredentials): Promise<AuthResult> => {
    const response = await axiosInstance.post<AuthResult, AuthResult>(
      '/customer-auth/login',
      credentials
    );
    return response;
  },

  /**
   * Register a new customer
   */
  signup: async (data: SignupCredentials): Promise<AuthResult> => {
    const response = await axiosInstance.post<AuthResult, AuthResult>(
      '/customer-auth/signup',
      data
    );
    return response;
  },

  /**
   * Logout current user
   */
  logout: async (): Promise<void> => {
    await axiosInstance.post('/customer-auth/logout');
  },

  /**
   * Refresh authentication tokens
   */
  refresh: async (): Promise<AuthResult> => {
    const response = await axiosInstance.post<AuthResult, AuthResult>(
      '/customer-auth/refresh'
    );
    return response;
  },

  /**
   * Get current logged-in customer details
   */
  getProfile: async (): Promise<Customer> => {
    const response = await axiosInstance.get<Customer, Customer>(
      '/customer-auth/profile',
      { _skipAuthRefresh: true } as any
    );
    return response;
  },
};
