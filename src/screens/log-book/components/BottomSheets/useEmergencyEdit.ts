import { useMemo } from 'react';
import { EmergencyFormValues } from '../../schema/emergencyContact.schema';
import { emergencyContacts } from '../types';
import { Fields } from '@/components/molecules/form';

export const useEmergencyEdit = (
  emergencyContact: emergencyContacts | undefined,
) => {
  const defaultValues: EmergencyFormValues = useMemo(() => {
    const isEdit = !!emergencyContact;
    return {
      name: isEdit ? emergencyContact?.name : '',
      phone: isEdit
        ? { ...emergencyContact?.contact }
        : {
            phoneNumber: '',
            callingCode: '',
            countryCode: '',
          },
      relation: isEdit ? emergencyContact?.relation : '',
    };
  }, [emergencyContact]);

  const fields = useMemo(
    () =>
      [
        {
          name: 'name',
          fieldType: 'TEXT',
          inBottomSheet: true,
        },
        {
          name: 'relation',
          fieldType: 'TEXT',
          inBottomSheet: true,
        },
        {
          name: 'phone',
          fieldType: 'PHONE',
          inBottomSheet: true,
        },
      ] as const satisfies Fields<EmergencyFormValues>[],
    [],
  );

  return {
    fields,
    defaultValues,
  };
};
