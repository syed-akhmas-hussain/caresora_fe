import {
  PhysicianFormValues,
  PhysicianSchema,
} from '../../schema/physician.schema';
import { DynamicForm } from '@/components/molecules/form';
import { HandleLayoutProvider, ScrollProvider } from '@/hooks';
import { usePhysicianEditSheet } from './usePhysicianEditSheet';
import { PhysicianEditSheetProps } from './types';

export const PhysicianEditSheet = ({
  physician,
  closeEditSheet,
}: PhysicianEditSheetProps) => {
  const { fields, defaultValues } = usePhysicianEditSheet(physician);

  const onSubmit = (data: PhysicianFormValues) => {
    console.log(data);
    closeEditSheet?.();
  };
  return (
    <ScrollProvider>
      <HandleLayoutProvider>
        <DynamicForm
          fields={fields}
          defaultValues={defaultValues}
          schema={PhysicianSchema}
          onSubmit={onSubmit}
          clearBtn={{
            title: 'Clear',
          }}
        />
      </HandleLayoutProvider>
    </ScrollProvider>
  );
};
