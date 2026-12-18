import z from 'zod';

export const FinanceCardSchema = z.object({
  logType: z
    .string()
    .optional()
    .refine(Boolean, 'Type of log must be atleast two characters.'),
  logDetails: z.string().optional(),
  transactionType: z
    .array(z.string())
    .min(1, 'Select any one mode of transaction'),
  amount: z
    .number({
      error: issue =>
        Number.isNaN(issue.input)
          ? 'Please enter a valid number'
          : 'Please enter a valid number',
    })
    .optional()
    .refine(
      value => value !== undefined && value !== 0,
      'Amount must not be 0 or empty',
    ),
});

export type FinanceCardFormValues = z.infer<typeof FinanceCardSchema>;
