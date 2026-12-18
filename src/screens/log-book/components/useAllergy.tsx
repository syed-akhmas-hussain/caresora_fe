import { Fields } from '@/components/molecules/form';
import { useTabBarHeight } from '@/hooks';
import { useMemo, useState } from 'react';
import { PatientAllergyFromValues } from '../schema/allergy.schema';

export const useAllergy = () => {
  const [selectedAllergy, setSelectedAllergy] = useState<string>('');
  const tabBarHeight = useTabBarHeight();

  const fields = useMemo(
    () =>
      [
        {
          name: 'allergy',
          fieldType: 'TEXT',
          inBottomSheet: true,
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
