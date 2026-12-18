import { HandleLayoutProvider, ScrollProvider } from '@/hooks';
import {
  PatientAllergyFromValues,
  PatientAllergySchema,
} from '../../schema/allergy.schema';
import { useAllergy } from '../useAllergy';
import { DynamicForm } from '@/components/molecules/form';
import { useMemo } from 'react';
import { AllergyEditSheetProps } from './types';

export const AllergyEditSheet = ({
  allergy,
  closeEditSheet,
}: AllergyEditSheetProps) => {
  const { fields } = useAllergy();

  const defaultValues: PatientAllergyFromValues = useMemo(() => {
    const isEdit = !!allergy;
    return {
      allergy: isEdit ? allergy : '',
    };
  }, [allergy]);

  const onSubmit = (data: PatientAllergyFromValues) => {
    console.log(data);
    closeEditSheet?.();
  };
  return (
    <ScrollProvider>
      <HandleLayoutProvider>
        <DynamicForm
          fields={fields}
          defaultValues={defaultValues}
          schema={PatientAllergySchema}
          onSubmit={onSubmit}
          clearBtn={{
            title: 'Clear',
          }}
        />
      </HandleLayoutProvider>
    </ScrollProvider>
  );
};
