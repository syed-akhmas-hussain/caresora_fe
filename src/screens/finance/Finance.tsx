import { SectionListRenderItemInfo, StyleSheet } from 'react-native';
import { FinanceHeader, FinanceLog, FinanceLogCard } from './components';
import { Colors, moderateScale, Sizes, verticalScale } from '@/theme';
import { PillTabs } from '@/navigation/navigators/components';
import { FilterSchema, FilterSchemaForm } from './schema';
import { useAppBottomSheet } from '@/hooks';
import { FilterBottomSheet } from '@/components/molecules/common';
import { TABS, useFinance } from './useFinance';
import { FinanceCard } from './BottomSheets/FinanceCard';
import { SectionList } from '@legendapp/list/section-list';
import { useCallback, useMemo } from 'react';

export type FinanceParams = {};

export const Finance = (_: FinanceParams) => {
  const {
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
  } = useFinance();

  const onSubmit = (data: FilterSchemaForm) => {
    onFilterSubmit(data);
    closeBottomSheet?.();
  };
  const { BottomSheet, openBottomSheet, closeBottomSheet } = useAppBottomSheet({
    children: (
      <FilterBottomSheet
        onSubmit={onSubmit}
        schema={FilterSchema}
        defaultValues={filterDefaultValues}
        fields={FilterFields}
      />
    ),
  });

  const closeSheet = () => closeFinanceLog?.();
  const {
    BottomSheet: FinanceLogSheet,
    openBottomSheet: openFinanceLog,
    closeBottomSheet: closeFinanceLog,
  } = useAppBottomSheet({
    children: <FinanceCard log={selectedLog} closeSheet={closeSheet} />,
    scrollable: true,
  });

  const onOpenFinanceSheet = useCallback(
    (log: FinanceLog | null = null) => {
      setSelectedLog(log);
      openFinanceLog?.();
    },
    [openFinanceLog, setSelectedLog],
  );

  const renderItem = useCallback(
    ({ item }: SectionListRenderItemInfo<FinanceLog>) => (
      <FinanceLogCard item={item} onPress={onOpenFinanceSheet} />
    ),
    [onOpenFinanceSheet],
  );

  const onBtnPress = useCallback(
    () => onOpenFinanceSheet(),
    [onOpenFinanceSheet],
  );
  const renderSectionHeader = useCallback(
    () => (
      <PillTabs
        tabs={TABS}
        value={tab}
        onChange={setTab}
        btnTitle="Entry"
        onBtnPress={onBtnPress}
        openBottomSheet={openBottomSheet}
      />
    ),
    [tab, setTab, onBtnPress, openBottomSheet],
  );

  const ListHeaderComponent = useMemo(
    () => <FinanceHeader onLayout={onLayout} />,
    [onLayout],
  );

  return (
    <>
      <SectionList
        ref={sectionListRef}
        sections={sections}
        keyExtractor={(item, index) => item.logType + index}
        ListHeaderComponent={ListHeaderComponent}
        renderItem={renderItem}
        stickySectionHeadersEnabled
        renderSectionHeader={renderSectionHeader}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.contentContainer,
          { paddingBottom: tabBarHeight },
        ]}
      />
      {BottomSheet}
      {FinanceLogSheet}
    </>
  );
};

const styles = StyleSheet.create({
  contentContainer: {
    gap: verticalScale(Sizes.lg),
    backgroundColor: Colors.background,
    paddingHorizontal: moderateScale(Sizes.sm),
    paddingTop: moderateScale(Sizes.sm),
  },
});
