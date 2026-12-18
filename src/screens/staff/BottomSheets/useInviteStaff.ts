import { Fields } from '@/components/molecules/form';
import { useMemo } from 'react';
import { InviteStaffFormValues } from '../schema/inviteStaff.schema';

export const useInviteStaff = () => {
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
          inBottomSheet: true,
        },
      ] as const satisfies Fields<InviteStaffFormValues>[],
    [],
  );

  return {
    fields,
    defaultValues,
  };
};
