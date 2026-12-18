import { DynamicForm } from '@/components/molecules/form';
import { HandleLayoutProvider, ScrollProvider } from '@/hooks';
import {
  InviteStaffFormValues,
  InviteStaffSchema,
} from '../schema/inviteStaff.schema';
import { useInviteStaff } from './useInviteStaff';

export type InviteStaffProps = {
  closeSheet?: () => void;
};

export const InviteStaff = ({ closeSheet }: InviteStaffProps) => {
  const { fields, defaultValues } = useInviteStaff();

  const onSubmit = (data: InviteStaffFormValues) => {
    closeSheet?.();
    console.log(data);
  };
  return (
    <ScrollProvider>
      <HandleLayoutProvider>
        <DynamicForm
          defaultValues={defaultValues}
          schema={InviteStaffSchema}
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
