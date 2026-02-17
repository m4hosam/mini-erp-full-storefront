import { z } from 'zod';
import { phoneRegex } from '@/features/auth/schemas/auth.schema';

export const trackOrderSchema = z.object({
  orderNumber: z
    .string()
    .trim()
    .min(1, 'Order number is required'),
  phone: z
    .string()
    .trim()
    .min(1, 'Phone number is required')
    .regex(phoneRegex, 'Phone number must start with +20 followed by 10 digits (e.g., +2010xxxxxxxx)'),
});

export type TrackOrderSchema = z.infer<typeof trackOrderSchema>;
