import z from 'zod';

export const EmergencySchema = z.object({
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
  relation: z
    .string()
    .optional()
    .refine(
      val => val && val?.length >= 3,
      'Relation must be at least of 3 characters',
    ),
});

export type EmergencyFormValues = z.infer<typeof EmergencySchema>;
