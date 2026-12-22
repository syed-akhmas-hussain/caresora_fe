import { LayoutChangeEvent } from 'react-native';
import { FinanceLog, financeLogs } from './components';
import { FilterSchemaForm } from './schema';
import { Fields } from '@/components/molecules/form';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useTabBarHeight } from '@/hooks/useTabBarHeight';
import { SectionListRef } from '@legendapp/list/section-list';

export const TABS = ['All', 'Money In', 'Money Out'] as const;

export type Tab = (typeof TABS)[number];

export const useFinance = () => {
  const [tab, setTab] = useState<Tab>('All');
  const sectionListRef = useRef<SectionListRef>(null);
  const [selectedLog, setSelectedLog] = useState<FinanceLog | null>(null);
  const headerHeightRef = useRef(0);
  const tabBarHeight = useTabBarHeight();

  useEffect(() => {
    if (!headerHeightRef.current) return;
    sectionListRef.current?.getScrollResponder()?.scrollResponderScrollTo({
      y: headerHeightRef.current + 10,
      animated: false,
    });
  }, [tab]);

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

  const data =
    tab.toLowerCase() === 'all'
      ? financeLogs
      : financeLogs.filter(i =>
          tab.toLowerCase() === 'money in' ? i?.amount > 0 : i?.amount < 0,
        );

  const onLayout = (e: LayoutChangeEvent) =>
    (headerHeightRef.current = e.nativeEvent.layout.height);

  const sections = [
    {
      title: 'logs',
      data,
    },
  ];

  return {
    onFilterSubmit,
    filterDefaultValues,
    FilterFields,
    tab,
    setTab,
    sectionListRef,
    sections,
    onLayout,
    selectedLog,
    setSelectedLog,
    tabBarHeight,
  };
};
