import {
  SectionList,
  SectionListRenderItemInfo,
  StyleSheet,
} from 'react-native';
import { FinanceHeader, FinanceLog, FinanceLogCard } from './components';
import { Colors, moderateScale, Sizes, verticalScale } from '@/theme';
import { PillTabs } from '@/navigation/navigators/components';
import { FilterSchema, FilterSchemaForm } from './schema';
import { useAppBottomSheet } from '@/hooks';
import { FilterBottomSheet } from '@/components/molecules/common';
import { TABS, useFinance } from './useFinance';
import { FinanceCard } from './BottomSheets/FinanceCard';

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

  const onOpenFinanceSheet = (log: FinanceLog | null = null) => {
    setSelectedLog(log);
    openFinanceLog?.();
  };

  const renderItem = ({ item }: SectionListRenderItemInfo<FinanceLog>) => {
    console.log('ITEM-->, ', item);
    return (
      <FinanceLogCard {...item} onPress={() => onOpenFinanceSheet(item)} />
    );
  };

  const onBtnPress = () => onOpenFinanceSheet();
  const renderSectionHeader = () => (
    <PillTabs
      tabs={TABS}
      value={tab}
      onChange={setTab}
      btnTitle="Entry"
      onBtnPress={onBtnPress}
      openBottomSheet={openBottomSheet}
    />
  );

  const ListHeaderComponent = <FinanceHeader onLayout={onLayout} />;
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
    paddingHorizontal: moderateScale(Sizes._2xs),
    paddingTop: moderateScale(Sizes.sm),
  },
});
