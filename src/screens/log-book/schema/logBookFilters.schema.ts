import z from 'zod';

export const logBookFilterSchema = z
  .object({
    startDate: z.date().optional(),
    endDate: z.date().optional(),
  })
  .superRefine((data, ctx) => {
    const { startDate, endDate } = data;
    if (!!startDate !== !!endDate) {
      ctx.addIssue({
        code: 'custom',
        message: 'Both start date and end date are required',
        path: [startDate ? 'endDate' : 'startDate'],
      });
    }
    if (startDate && endDate && endDate < startDate) {
      ctx.addIssue({
        code: 'custom',
        message: 'End date must be greater than start date',
        path: ['endDate'],
      });
    }
  });

export type LogBookFilterType = z.infer<typeof logBookFilterSchema>;
