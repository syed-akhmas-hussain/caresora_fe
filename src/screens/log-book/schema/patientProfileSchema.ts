import z from 'zod';

export const PatientSchema = z.object({
  name: z
    .string()
    .optional()
    .refine(
      val => val?.length && val?.length > 2,
      'Name must be atleast of two characters',
    ),
  bloodGroup: z.string().regex(/^(A|B|AB|O)[+-]$/i, 'Invalid blood group'),
  age: z
    .number()
    .optional()
    .refine(val => val && val > 0 && val < 100, 'Enter a valid age'),
  diseaseDesc: z.string().optional(),
});

export type PatientFormValues = z.infer<typeof PatientSchema>;
