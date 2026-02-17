import { z } from 'zod';
import { phoneRegex } from '@/features/auth/schemas/auth.schema';

export const checkoutSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(2, 'Name must be at least 2 characters'),
    phone: z
      .string()
      .trim()
      .min(1, 'Phone number is required')
      .regex(phoneRegex, 'Phone number must start with +20 followed by 10 digits (e.g., +2010xxxxxxxx)'),
    selectedAddressId: z.string(),
    address: z.string().trim(),
    addressDetails: z.string().trim(),
    area: z.string().trim(),
    notes: z.string().trim(),
    couponCode: z.string().trim(),
  })
  .superRefine((values, ctx) => {
    if (!values.selectedAddressId && !values.address) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['address'],
        message: 'Address is required when no saved address is selected',
      });
    }
  });

export type CheckoutFormSchema = z.infer<typeof checkoutSchema>;
