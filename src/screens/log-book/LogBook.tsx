import {
  SectionList,
  SectionListRenderItemInfo,
  StyleSheet,
  View,
} from 'react-native';
import { Colors, moderateScale, Sizes, verticalScale } from '@/theme';
import { PatientCard } from './components/PatientCard';
import { LogCard } from './components';
import { PillTabs } from '@/navigation/navigators/components/PillsTopTabs';
import { PatientLog } from './components/mockData';
import { useAppBottomSheet } from '@/hooks';
import { TABS, useLogBook } from './useLogBook';
import { FilterBottomSheet } from '@/components/molecules/common/FilterBottomSheet';
import { logBookFilterSchema } from './filters/logBookFilters';

export const LogBook = () => {
  const {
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
  } = useLogBook();

  const { BottomSheet, openBottomSheet, closeBottomSheet } = useAppBottomSheet({
    children: (
      <FilterBottomSheet
        onSubmit={onFilterSubmit}
        schema={logBookFilterSchema}
        defaultValues={logBookFilterDefaultValues}
        fields={logBookFilterFields}
      />
    ),
  });

  const renderItem = ({ item }: SectionListRenderItemInfo<PatientLog>) => (
    <View>
      <LogCard {...item} />
    </View>
  );

  const renderSectionHeader = () => (
    <PillTabs
      tabs={TABS}
      value={tab}
      onChange={setTab}
      btnTitle="Add Entry"
      onBtnPress={onBtnPress}
      openBottomSheet={openBottomSheet}
      closeBottomSheet={closeBottomSheet}
      // onSearchSubmit={onSearchSubmit} ---> use this to have search bar, and bottomsheet for other filters
    />
  );

  const ListHeaderComponent = () => (
    <View onLayout={onLayout}>
      <PatientCard />
    </View>
  );

  return (
    <>
      <SectionList
        ref={sectionListRef}
        sections={sections}
        keyExtractor={item => String(item.id)}
        ListHeaderComponent={ListHeaderComponent}
        renderSectionHeader={renderSectionHeader}
        stickySectionHeadersEnabled
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.contentContainer}
      />

      {BottomSheet}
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
