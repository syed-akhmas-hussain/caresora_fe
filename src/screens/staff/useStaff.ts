import { Fields } from '@/components/molecules/form';
import { FilterSchemaForm } from './schema';
import { mockData } from './components';
import { useMemo } from 'react';
import { useTabBarHeight } from '@/hooks/useTabBarHeight';

export const useStaff = () => {
  const tabBarHeight = useTabBarHeight();

  const filterDefaultValues: FilterSchemaForm = useMemo(
    () => ({
      startDate: undefined,
      endDate: undefined,
    }),
    [],
  );

  const onFilterSubmit = (data: FilterSchemaForm) => {
    const payload = {
      startDate: data.startDate?.toISOString(),
      endDate: data.endDate?.toISOString(),
    };
    console.log('PAYLOAD: ', payload);
  };

  const FilterFields = useMemo(
    () =>
      [
        {
          layout: 'row',
          fields: [
            {
              name: 'startDate',
              fieldType: 'DATE',
              required: false,
            },
            {
              name: 'endDate',
              fieldType: 'DATE',
              required: false,
            },
          ],
        },
      ] as const satisfies Fields<FilterSchemaForm>[],
    [],
  );

  const headerProps = {
    onDutyCount: mockData.filter(staff => staff.status.isClockedIn).length,
    total: mockData.length,
  };

  return {
    headerProps,
    FilterFields,
    onFilterSubmit,
    filterDefaultValues,
    tabBarHeight,
  };
};
