// LogBook.tsx
import { useEffect, useRef, useState } from 'react';
import {
  LayoutChangeEvent,
  SectionList,
  SectionListRenderItemInfo,
  StyleSheet,
  View,
} from 'react-native';
import { Colors, moderateScale, Sizes, verticalScale } from '@/theme';
import { PatientCard } from './components/PatientCard';
import { LogCard } from './components';
import { PillTabs } from '@/navigation/navigators/components/PillsTopTabs';
import { PatientLog, patientLogs } from './components/mockData';

const TABS = ['All', 'Vitals', 'Medication'] as const;
type Tab = (typeof TABS)[number];

export const LogBook = () => {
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
      ? patientLogs
      : patientLogs.filter(i => i.type.toLowerCase() === tab.toLowerCase());

  const onLayout = (e: LayoutChangeEvent) => {
    patientCardHeight.current = e.nativeEvent.layout.height;
  };

  const renderItem = ({ item }: SectionListRenderItemInfo<PatientLog>) => (
    <View>
      <LogCard {...item} />
    </View>
  );

  const sections = [
    {
      title: 'Logs',
      data,
    },
  ];

  const renderSectionHeader = () => (
    <PillTabs
      tabs={TABS}
      value={tab}
      onChange={setTab}
      btnTitle="Add Entry"
      onBtnPress={() => {}}
    />
  );

  return (
    <SectionList
      ref={sectionListRef}
      sections={sections}
      keyExtractor={item => String(item.id)}
      ListHeaderComponent={
        <View onLayout={onLayout}>
          <PatientCard />
        </View>
      }
      renderSectionHeader={renderSectionHeader}
      stickySectionHeadersEnabled
      renderItem={renderItem}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.contentContainer}
    />
  );
};

const styles = StyleSheet.create({
  contentContainer: {
    gap: verticalScale(Sizes.lg),
    backgroundColor: Colors.background,
    paddingHorizontal: moderateScale(Sizes._2xs),
    paddingTop: moderateScale(Sizes.sm),
  },
});
