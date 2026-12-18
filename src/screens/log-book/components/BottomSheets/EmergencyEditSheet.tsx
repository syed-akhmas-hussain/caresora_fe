import {
  EmergencyFormValues,
  EmergencySchema,
} from '../../schema/emergencyContact.schema';
import { DynamicForm } from '@/components/molecules/form';
import { HandleLayoutProvider, ScrollProvider } from '@/hooks';
import { useEmergencyEdit } from './useEmergencyEdit';
import { EmergencyEditSheetProps } from './types';

export const EmergencyEditSheet = ({
  emergencyContact,
  closeEditSheet,
}: EmergencyEditSheetProps) => {
  const { fields, defaultValues } = useEmergencyEdit(emergencyContact);

  const onSubmit = (data: EmergencyFormValues) => {
    console.log(data);
    closeEditSheet?.();
  };
  return (
    <ScrollProvider>
      <HandleLayoutProvider>
        <DynamicForm
          fields={fields}
          schema={EmergencySchema}
          defaultValues={defaultValues}
          onSubmit={onSubmit}
          clearBtn={{
            title: 'Clear',
          }}
        />
      </HandleLayoutProvider>
    </ScrollProvider>
  );
};
