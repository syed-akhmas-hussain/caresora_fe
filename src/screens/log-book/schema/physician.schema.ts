import z from 'zod';

export const PhysicianSchema = z.object({
  name: z
    .string()
    .optional()
    .refine(
      val => val && val?.length >= 2,
      'Name must be of at least 2 characters',
    ),
  phone: z.object({
    phoneNumber: z
      .string()
      .regex(
        /^(03\d{9}|0[2-9]\d{8,10})$/,
        'Enter a valid Pakistani phone number',
      ),
    countryCode: z.string(),
    callingCode: z.string(),
  }),
});

export type PhysicianFormValues = z.infer<typeof PhysicianSchema>;
