import { Fields } from '@/components/molecules/form';
import { InventoryFilterSchemaForm } from './schema/filterSchema.schema';
import { useEffect, useMemo, useRef, useState } from 'react';
import { inventoryData, InventoryItem } from './components';
import { FilterSchemaForm } from '../staff/schema';
import { SearchText } from '@/components/molecules/common';
import { useTabBarHeight } from '@/hooks/useTabBarHeight';
import { LegendListRef } from '@legendapp/list/react-native';
export const TABS = ['All', 'Medical', 'Kitchen', 'Misc'] as const;
export type Tab = (typeof TABS)[number];

export const TABS_ROW_INDEX = 0;

export type Filters = {
  tab: Tab;
} & SearchText &
  Partial<Record<'startDate' | 'endDate', string>>;

export const useInventory = () => {
  const [selectedLog, setSelectedLog] = useState<InventoryItem | null>(null);
  const legendListRef = useRef<LegendListRef>(null);
  const [tab, setTab] = useState<Tab>('All'); //onTabChange
  const [_filters, setFilters] = useState<Filters>({
    tab,
    startDate: '',
    endDate: '',
    search: '',
  });
  const tabBarHeight = useTabBarHeight();
  //use onTabChange to set current active tab index
  //make flat list dynamic to accept url so that tab index is used as cache and query refetches onTabChange
  useEffect(() => {
    legendListRef.current?.scrollToOffset({
      offset: 0,
      animated: false,
    });
  }, [tab]);
  //temporary data fix
  const currTabData =
    tab.toLowerCase() === 'all'
      ? inventoryData
      : inventoryData.filter(
          i => i.category.toLowerCase() === tab.toLowerCase(),
        );

  const filterDefaultValues: FilterSchemaForm = useMemo(
    () => ({
      startDate: undefined,
      endDate: undefined,
    }),
    [],
  );

  const onFilterSubmit = (data: FilterSchemaForm) => {
    const dump = {
      startDate: data.startDate?.toISOString(),
      endDate: data.endDate?.toISOString(),
    };
    setFilters(prev => ({
      ...prev,
      ...dump,
    }));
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
      ] as const satisfies Fields<InventoryFilterSchemaForm>[],
    [],
  );

  const onSearchSubmit = (search: SearchText) => {
    setFilters(prev => ({
      ...prev,
      ...search,
    }));
  };
  return {
    onFilterSubmit,
    filterDefaultValues,
    FilterFields,
    legendListRef,
    currTabData,
    tab,
    setTab,
    selectedLog,
    setSelectedLog,
    onSearchSubmit,
    tabBarHeight,
  };
};
