import { useEffect, useRef, useState } from 'react';
import { LayoutChangeEvent } from 'react-native';
import { PatientLog, patientLogs } from './components';
import { Fields } from '@/components/molecules/form';
import { SearchText } from '@/components/molecules/common';
import { LogBookFilterType } from './schema/logBookFilters.schema';
import { useTabBarHeight } from '@/hooks/useTabBarHeight';
import { SectionListRef } from '@legendapp/list/section-list';

export const TABS = ['All', 'Vitals', 'Medication'] as const;
export type Tab = (typeof TABS)[number];

export const useLogBook = (logsData: PatientLog[] = patientLogs) => {
  const sectionListRef = useRef<SectionListRef>(null);
  const patientCardHeight = useRef(0);
  const [tab, setTab] = useState<Tab>('All');
  const [selectedLog, setSelectedLog] = useState<PatientLog | undefined>(
    undefined,
  );
  const tabBarHeight = useTabBarHeight();

  useEffect(() => {
    if (!patientCardHeight.current) return;

    sectionListRef.current?.getScrollResponder()?.scrollResponderScrollTo({
      animated: false,
      y: patientCardHeight.current + 50,
    });
  }, [tab]);

  //do below thing by query using react query
  const data =
    tab.toLowerCase() === 'all'
      ? logsData
      : logsData.filter(i => i.type.toLowerCase() === tab.toLowerCase());

  const onLayout = (e: LayoutChangeEvent) => {
    patientCardHeight.current = e.nativeEvent.layout.height;
  };

  const sections = [
    {
      title: 'Logs',
      data,
    },
  ];

  const logBookFilterDefaultValues: LogBookFilterType = {
    startDate: undefined,
    endDate: undefined,
  };

  const logBookFilterFields = [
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
  ] satisfies Fields<LogBookFilterType>[];

  const onFilterSubmit = (d: LogBookFilterType) => {
    const payload = {
      startDate: d.startDate?.toISOString(),
      endDate: d.endDate?.toISOString(),
    };
    console.log('PAYLOAD: ', payload);
  };

  const onSearchSubmit = (searchTxt: SearchText) => {
    console.log(searchTxt);
  };

  return {
    tab,
    setTab,
    sectionListRef,
    sections,
    onLayout,
    logBookFilterDefaultValues,
    logBookFilterFields,
    onFilterSubmit,
    onSearchSubmit,
    selectedLog,
    setSelectedLog,
    tabBarHeight,
  };
};
