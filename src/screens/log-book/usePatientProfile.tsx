import { useMemo } from 'react';
import { PatientFormValues } from './schema/patientProfileSchema';
import { Fields } from '@/components/molecules/form';
import { patientData } from './components';

export enum PATIENT_CARE {
  ALLERGY = 'Allergies',
  EMERGENCY_CONTACT = 'Emergency Contac(s)',
  PHYSICIAN = 'Phyisician(s)',
}

export const usePatientProfile = (patient: patientData) => {
  const defaultValues: PatientFormValues = useMemo(
    () => ({
      name: patient?.name ?? '',
      bloodGroup: patient?.bloodGroup ?? '',
      age: patient?.age ?? undefined,
      diseaseDesc: patient?.disease ?? '',
    }),
    [patient],
  );

  const fields = useMemo(
    () =>
      [
        {
          name: 'name',
          fieldType: 'TEXT',
        },
        {
          layout: 'row',
          fields: [
            {
              name: 'bloodGroup',
              fieldType: 'TEXT',
            },
            {
              name: 'age',
              fieldType: 'NUMBER',
            },
          ],
        },
        {
          name: 'diseaseDesc',
          fieldType: 'MULTILINE',
        },
      ] as const satisfies Fields<PatientFormValues>[],
    [],
  );

  return {
    defaultValues,
    fields,
  };
};
