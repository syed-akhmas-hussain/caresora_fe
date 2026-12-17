import z from 'zod';

export const InvnetoryCardSchema = z.object({
  category: z.array(z.string()).min(1, {
    message: 'Please select any option',
  }),
  name: z
    .string()
    .optional()
    .refine(
      val => val?.length && val?.length > 2,
      'Name must be atleast of two characters',
    ),
  minTreshold: z
    .int()
    .optional()
    .refine(val => val && val >= 1, 'Please enter a valid Treshold value'),
  qty: z
    .int()
    .optional()
    .refine(val => val && val >= 1, 'Please enter a valid Quantity'),
  unit: z
    .string()
    .refine(val => val?.length, 'Unit must be atleast of one characters'),
});

export type InventoryCardFormValues = z.infer<typeof InvnetoryCardSchema>;
