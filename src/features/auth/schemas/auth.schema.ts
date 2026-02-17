import { z } from 'zod';

/**
 * Egyptian phone number validation:
 * Backend expects +20 followed by 10 digits (010, 011, 012, 015)
 */
export const phoneRegex = /^\+201[0125][0-9]{8}$/;

/**
 * Login form validation schema
 */
export const loginSchema = z.object({
  phone: z
    .string()
    .min(1, 'Phone number is required')
    .regex(phoneRegex, 'Phone number must start with +20 followed by 10 digits (e.g., +2010xxxxxxxx)'),
  password: z
    .string()
    .min(1, 'Password is required')
    .min(6, 'Password must be at least 6 characters'),
});

export type LoginSchema = z.infer<typeof loginSchema>;

/**
 * Register form validation schema
 */
export const registerSchema = z.object({
  name: z
    .string()
    .min(2, 'Name must be at least 2 characters'),
  phone: z
    .string()
    .min(1, 'Phone number is required')
    .regex(phoneRegex, 'Phone number must start with +20 followed by 10 digits (e.g., +2010xxxxxxxx)'),
  password: z
    .string()
    .min(6, 'Password must be at least 6 characters'),
  address: z
    .string()
    .min(5, 'Address is required (at least 5 characters)'),
  addressDetails: z
    .string()
    .optional(),
  area: z
    .string()
    .optional(),
});

export const signupSchema = registerSchema;

export type RegisterSchema = z.infer<typeof registerSchema>;
export type SignupSchema = RegisterSchema;
