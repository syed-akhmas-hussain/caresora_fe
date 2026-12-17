import { useMemo } from 'react';
import z from 'zod';
import { FinanceLog } from '../components';
import { DynamicForm, Fields } from '@/components/molecules/form';
import { HandleLayoutProvider, ScrollProvider } from '@/hooks';
import { InputOptions } from '@/components/molecules/inputs/choice';

//commenting date because createdAt will be used and updatedAt as well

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

export type FinanceCardProps = {
  log: FinanceLog | null;
  closeSheet?: () => void;
};

export const FinanceCard = ({ log, closeSheet }: FinanceCardProps) => {
  const defaultValues: FinanceCardFormValues = useMemo(() => {
    const isEdit = !!log;
    return {
      logType: isEdit ? log?.logType : '',
      logDetails: isEdit ? log?.logDetails : '',
      // date: isEdit ? log?.date : undefined,
      transactionType: isEdit ? (log.amount < 0 ? ['credit'] : ['debit']) : [],
      amount: isEdit ? log?.amount : undefined,
    };
  }, [log]);

  const options: InputOptions[] = useMemo(
    () =>
      [
        {
          label: 'Debit',
          value: 'debit',
        },
        {
          label: 'Credit',
          value: 'credit',
        },
      ] as const,
    [],
  );
  const fields = useMemo(
    () =>
      [
        {
          name: 'logType',
          fieldType: 'TEXT',
        },
        {
          name: 'logDetails',
          fieldType: 'MULTILINE',
          required: false,
        },
        // {
        //     name: 'date',
        //     fieldType: 'DATE'
        // },
        {
          name: 'transactionType',
          fieldType: 'RADIO',
          options,
        },
        {
          name: 'amount',
          fieldType: 'NUMBER',
        },
      ] as const satisfies Fields<FinanceCardFormValues>[],
    [options],
  );

  const onSubmit = (data: FinanceCardFormValues) => {
    closeSheet?.();
    console.log(data);
  };

  return (
    <ScrollProvider>
      <HandleLayoutProvider>
        <DynamicForm
          defaultValues={defaultValues}
          schema={FinanceCardSchema}
          fields={fields}
          onSubmit={onSubmit}
          clearBtn={{
            title: 'Clear',
          }}
        />
      </HandleLayoutProvider>
    </ScrollProvider>
  );
};
