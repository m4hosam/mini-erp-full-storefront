import { z } from 'zod';

export const addressSchema = z.object({
  address: z
    .string()
    .trim()
    .min(5, 'Address is required (at least 5 characters)'),
  addressDetails: z.string().trim(),
  area: z.string().trim(),
});

export type AddressFormSchema = z.infer<typeof addressSchema>;
