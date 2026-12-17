import { Fields } from '@/components/molecules/form';
import { useTabBarHeight } from '@/hooks';
import { useMemo, useState } from 'react';
import { PatientAllergyFromValues } from './Allergy';

export const useAllergy = () => {
  const [selectedAllergy, setSelectedAllergy] = useState<string>('');
  const tabBarHeight = useTabBarHeight();

  const fields = useMemo(
    () =>
      [
        {
          name: 'allergy',
          fieldType: 'TEXT',
        },
      ] as const satisfies Fields<PatientAllergyFromValues>[],
    [],
  );

  return {
    tabBarHeight,
    selectedAllergy,
    setSelectedAllergy,
    fields,
  };
};
