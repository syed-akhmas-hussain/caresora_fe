import { useMemo } from 'react';
import { personContact } from '../types';
import { PhysicianFormValues } from '../../schema/physician.schema';
import { Fields } from '@/components/molecules/form';

export const usePhysicianEditSheet = (physician: personContact | undefined) => {
  const defaultValues: PhysicianFormValues = useMemo(() => {
    const isEdit = !!physician;
    return {
      name: isEdit ? physician?.name : '',
      phone: isEdit
        ? { ...physician?.contact }
        : {
            phoneNumber: '',
            countryCode: '',
            callingCode: '',
          },
    };
  }, [physician]);

  const fields = useMemo(
    () =>
      [
        {
          name: 'name',
          fieldType: 'TEXT',
          inBottomSheet: true,
        },
        {
          name: 'phone',
          fieldType: 'PHONE',
          inBottomSheet: true,
        },
      ] as const satisfies Fields<PhysicianFormValues>[],
    [],
  );

  return {
    fields,
    defaultValues,
  };
};
