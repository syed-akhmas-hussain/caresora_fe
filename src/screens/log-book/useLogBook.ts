import { useEffect, useRef, useState } from 'react';
import { LayoutChangeEvent, SectionList } from 'react-native';
import { PatientLog, patientLogs } from './components';
import { BottomSheetFilter } from './LogBook';
import { Fields } from '@/components/molecules/form';
import { SearchText } from '@/components/molecules/common';

export const TABS = ['All', 'Vitals', 'Medication'] as const;
export type Tab = (typeof TABS)[number];

export const useLogBook = (logsData: PatientLog[] = patientLogs) => {
  const sectionListRef = useRef<SectionList<PatientLog>>(null);
  const patientCardHeight = useRef(0);
  const [tab, setTab] = useState<Tab>('All');

  useEffect(() => {
    if (!patientCardHeight.current) return;

    sectionListRef.current?.getScrollResponder()?.scrollTo({
      animated: false,
      y: patientCardHeight.current + 50,
    });
  }, [tab]);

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

  const onBtnPress = () => {};

  const logBookFilterDefaultValues: BottomSheetFilter = {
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
  ] satisfies Fields<BottomSheetFilter>[];

  const onFilterSubmit = (data: BottomSheetFilter) => {
    console.log(data.startDate instanceof Date); // true?
    console.log(data.endDate instanceof Date); // true?
    const payload = {
      startDate: data.startDate?.toISOString(),
      endDate: data.endDate?.toISOString(),
    };
    console.log('PAYLOAD: ', payload);
  };

  const onSearchSubmit = (data: SearchText) => {
    console.log(data);
  };

  return {
    tab,
    setTab,
    sectionListRef,
    sections,
    onLayout,
    onBtnPress,
    logBookFilterDefaultValues,
    logBookFilterFields,
    onFilterSubmit,
    onSearchSubmit,
  };
};
