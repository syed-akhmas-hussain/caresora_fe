// LogBook.tsx
import { useEffect, useRef, useState } from 'react';
import { LayoutChangeEvent, SectionList, StyleSheet, View } from 'react-native';
import { Colors, moderateScale, Sizes, verticalScale } from '@/theme';
import { PatientCard } from './components/PatientCard';
import { LogCard } from './components';
import { PillTabs } from '@/navigation/navigators/components/PillsTopTabs';
import { patientLogs } from './components/mockData';

const TABS = ['All', 'Vitals', 'Medication'] as const;
type Tab = (typeof TABS)[number];

export const LogBook = () => {
  const sectionListRef = useRef<SectionList>(null);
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

  return (
    <SectionList
      ref={sectionListRef}
      sections={[
        {
          title: 'Logs',
          data,
        },
      ]}
      keyExtractor={item => String(item.id)}
      ListHeaderComponent={
        <View onLayout={onLayout}>
          <PatientCard />
        </View>
      }
      renderSectionHeader={() => (
        <PillTabs
          tabs={TABS}
          value={tab}
          onChange={setTab}
          btnTitle="Add Entry"
          onBtnPress={() => {}}
        />
      )}
      stickySectionHeadersEnabled
      renderItem={({ item }) => (
        <View>
          <LogCard {...item} />
        </View>
      )}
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
