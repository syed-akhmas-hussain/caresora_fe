import { InputOptions } from '@/components/molecules/inputs/choice';
import { FinanceLog } from '../components';
import { useMemo } from 'react';
import { FinanceCardFormValues } from '../schema';
import { Fields } from '@/components/molecules/form';

export const useFinanceCard = (log: FinanceLog | null) => {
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
          inBottomSheet: true,
        },
        {
          name: 'logDetails',
          fieldType: 'MULTILINE',
          required: false,
          inBottomSheet: true,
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
          inBottomSheet: true,
        },
      ] as const satisfies Fields<FinanceCardFormValues>[],
    [options],
  );

  return {
    fields,
    defaultValues,
  };
};
