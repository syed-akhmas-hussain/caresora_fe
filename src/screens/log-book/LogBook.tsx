import { SectionListRenderItemInfo, StyleSheet, View } from 'react-native';
import { Colors, moderateScale, Sizes, verticalScale } from '@/theme';
import { LogCard, mock_data, PatientCard, PatientLog } from './components';
import { PillTabs } from '@/navigation/navigators/components';
import { useAppBottomSheet } from '@/hooks';
import { TABS, useLogBook } from './useLogBook';
import { FilterBottomSheet } from '@/components/molecules/common';
import {
  logBookFilterSchema,
  LogBookFilterType,
} from './schema/logBookFilters.schema';
import { LOG_BOOK_STACK_SCREENS } from '@/navigation/navigators/LogBookStack';
import { LogCardEdit } from './components/BottomSheets/LogCardEdit';
import { LogBookProps } from './types';
import { SectionList } from '@legendapp/list/section-list';
import { useCallback, useMemo } from 'react';

export const LogBook = ({ navigation }: LogBookProps) => {
  const {
    tab,
    setTab,
    sectionListRef,
    sections,
    onLayout,
    logBookFilterDefaultValues,
    logBookFilterFields,
    onFilterSubmit,
    // onSearchSubmit,
    selectedLog,
    setSelectedLog,
    tabBarHeight,
  } = useLogBook();

  const onSubmit = (data: LogBookFilterType) => {
    onFilterSubmit(data);
    closeBottomSheet?.();
  };
  const { BottomSheet, openBottomSheet, closeBottomSheet } = useAppBottomSheet({
    children: (
      <FilterBottomSheet
        onSubmit={onSubmit}
        schema={logBookFilterSchema}
        defaultValues={logBookFilterDefaultValues}
        fields={logBookFilterFields}
      />
    ),
  });
  //create same sheet for edit and update, if logData is null the its add else delete
  const closeSheeet = () => closeLogCardSheet();
  const {
    BottomSheet: LogCardEditSheet,
    openBottomSheet: openLogCardSheet,
    closeBottomSheet: closeLogCardSheet,
  } = useAppBottomSheet({
    children: <LogCardEdit logData={selectedLog} closeSheeet={closeSheeet} />,
    scrollable: true,
  });

  const onOpenLogCardSheet = useCallback(
    (log: PatientLog | undefined = undefined) => {
      setSelectedLog(log);
      openLogCardSheet?.();
    },
    [setSelectedLog, openLogCardSheet],
  );

  const renderItem = useCallback(
    ({ item }: SectionListRenderItemInfo<PatientLog>) => (
      <LogCard item={item} onPress={onOpenLogCardSheet} />
    ),
    [onOpenLogCardSheet],
  );

  const onPatientCardPress = useCallback(
    () =>
      navigation.navigate(LOG_BOOK_STACK_SCREENS.PATIENT_PROFILE, {
        ...mock_data?.patient,
      }),
    [navigation],
  );

  const onBtnPress = useCallback(
    () => onOpenLogCardSheet(),
    [onOpenLogCardSheet],
  );
  const renderSectionHeader = useCallback(
    () => (
      <PillTabs
        tabs={TABS}
        value={tab}
        onChange={setTab}
        btnTitle="Add Entry"
        onBtnPress={onBtnPress}
        openBottomSheet={openBottomSheet}
        // onSearchSubmit={onSearchSubmit} ---> use this to have search bar,
        // and bottomsheet for other filters
      />
    ),
    [tab, setTab, onBtnPress, openBottomSheet],
  );

  const ListHeaderComponent = useMemo(
    () => (
      <View onLayout={onLayout}>
        <PatientCard onPress={onPatientCardPress} />
      </View>
    ),
    [onLayout, onPatientCardPress],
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
        contentContainerStyle={[
          styles.contentContainer,
          { paddingBottom: tabBarHeight + Sizes._2xs },
        ]}
      />
      {BottomSheet}
      {LogCardEditSheet}
    </>
  );
};

const styles = StyleSheet.create({
  contentContainer: {
    gap: verticalScale(Sizes.lg),
    backgroundColor: Colors.background,
    paddingHorizontal: moderateScale(Sizes.sm),
    paddingTop: moderateScale(Sizes.sm),
    // flex: 1
  },
});
