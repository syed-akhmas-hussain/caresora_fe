import { DynamicForm, Fields } from '@/components/molecules/form';
import { HandleLayoutProvider, ScrollProvider } from '@/hooks';
import { useMemo } from 'react';
import z from 'zod';

const InviteStaffSchema = z.object({
  email: z.email('Invalid Email address'),
});

export type InviteStaffFormValues = z.infer<typeof InviteStaffSchema>;

export type InviteStaffProps = {
  closeSheet?: () => void;
};
export const InviteStaff = ({ closeSheet }: InviteStaffProps) => {
  const defaultValues = useMemo(
    () => ({
      email: '',
    }),
    [],
  );
  const fields = useMemo(
    () =>
      [
        {
          name: 'email',
          fieldType: 'EMAIL',
        },
      ] as const satisfies Fields<InviteStaffFormValues>[],
    [],
  );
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
