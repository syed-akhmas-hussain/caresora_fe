import { InventoryItem } from '../components';
import { DynamicForm } from '@/components/molecules/form';
import { HandleLayoutProvider, ScrollProvider } from '@/hooks';
import { InventoryCardFormValues, InvnetoryCardSchema } from '../schema';
import { useInventoryCard } from './useInventoryCard';

export type InventoryCardEditProps = {
  currentLog: InventoryItem | null;
  closeSheet?: () => void | undefined;
};

export const InventoryCardEdit = ({
  currentLog,
  closeSheet,
}: InventoryCardEditProps) => {
  const { defaultValues, inventoryFields } = useInventoryCard(currentLog);
  const onSubmit = (data: InventoryCardFormValues) => {
    closeSheet?.();
    console.log(data);
  };
  return (
    <ScrollProvider>
      <HandleLayoutProvider>
        <DynamicForm
          defaultValues={defaultValues}
          schema={InvnetoryCardSchema}
          fields={inventoryFields}
          onSubmit={onSubmit}
          onError={err => console.log(err)}
          clearBtn={{
            title: 'Clear',
          }}
        />
      </HandleLayoutProvider>
    </ScrollProvider>
  );
};
