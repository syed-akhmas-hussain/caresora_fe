import z from 'zod';

export const PatientAllergySchema = z.object({
  allergy: z.string().refine(Boolean, 'Please enter a valid value'),
});

export type PatientAllergyFromValues = z.infer<typeof PatientAllergySchema>;
