import { FinanceLog } from '../components';
import { DynamicForm } from '@/components/molecules/form';
import { HandleLayoutProvider, ScrollProvider } from '@/hooks';
import {
  FinanceCardFormValues,
  FinanceCardSchema,
} from '../schema/finance.schema';
import { useFinanceCard } from './useFinanceCard';

//commenting date because createdAt will be used and updatedAt as well

export type FinanceCardProps = {
  log: FinanceLog | null;
  closeSheet?: () => void;
};

export const FinanceCard = ({ log, closeSheet }: FinanceCardProps) => {
  const { fields, defaultValues } = useFinanceCard(log);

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
