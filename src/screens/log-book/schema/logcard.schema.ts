import { rangeChecker, generateRangeErrorMsg } from '@/utils/utils';
import z from 'zod';

export const LogCardSchema = z
  .object({
    vitals: z.array(z.string()).min(1, {
      message: 'Please select any option',
    }),
    systolic: z
      .int()
      .optional()
      .refine(
        val => rangeChecker(val, 40, 300),
        generateRangeErrorMsg('Systolic', 40, 300),
      ),
    diastolic: z
      .int()
      .optional()
      .refine(
        val => rangeChecker(val, 20, 200),
        generateRangeErrorMsg('Diastolic', 20, 200),
      ),
    temp: z
      .number()
      .optional()
      .refine(
        val => rangeChecker(val, 77, 113),
        generateRangeErrorMsg('Temperature', 77, 113),
      ),
    spo2: z
      .number()
      .optional()
      .refine(
        val => rangeChecker(val, 50, 100),
        generateRangeErrorMsg('SpO2', 50, 100),
      ),
    pulse: z
      .number()
      .optional()
      .refine(
        val => rangeChecker(val, 20, 250),
        generateRangeErrorMsg('Temperature', 20, 250),
      ),
    note: z.string().optional(),
  })
  .refine(
    ({ systolic, diastolic }) => systolic && diastolic && systolic > diastolic,
    {
      message: 'Systolic must be greater than diastolic',
      path: ['systolic'],
    },
  );

export type LogCardFormValues = z.infer<typeof LogCardSchema>;
