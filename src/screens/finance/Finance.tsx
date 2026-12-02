import { LayoutChangeEvent, SectionList, StyleSheet } from 'react-native';
import { financeLogs, FinanceHeader, FinanceLogCard } from './components';
import { Colors, moderateScale, Sizes, verticalScale } from '@/theme';
import { PillTabs } from '@/navigation/navigators/components';
import { useEffect, useRef, useState } from 'react';

export type FinanceParams = {};

const TABS = ['All', 'Money In', 'Money Out'] as const;
type Tab = (typeof TABS)[number];

export const Finance = (_: FinanceParams) => {
  const [tab, setTab] = useState<Tab>('All');
  const sectionListRef = useRef<SectionList>(null);
  const headerHeightRef = useRef(0);

  useEffect(() => {
    if (!headerHeightRef.current) return;
    sectionListRef.current?.getScrollResponder()?.scrollTo({
      y: headerHeightRef.current + 10,
      animated: false,
    });
  }, [tab]);

  const data =
    tab.toLowerCase() === 'all'
      ? financeLogs
      : financeLogs.filter(i =>
          tab.toLowerCase() === 'money in' ? i?.amount > 0 : i?.amount < 0,
        );

  const onLayout = (e: LayoutChangeEvent) =>
    (headerHeightRef.current = e.nativeEvent.layout.height);

  return (
    <SectionList
      ref={sectionListRef}
      sections={[
        {
          title: 'Logs',
          data,
        },
      ]}
      keyExtractor={(item, index) => item.logType + index}
      ListHeaderComponent={<FinanceHeader onLayout={onLayout} />}
      renderItem={({ item }) => <FinanceLogCard {...item} />}
      stickySectionHeadersEnabled
      renderSectionHeader={() => (
        <PillTabs
          tabs={TABS}
          value={tab}
          onChange={setTab}
          btnTitle="Entry"
          onBtnPress={() => {}}
        />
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
