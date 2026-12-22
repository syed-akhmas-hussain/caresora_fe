import { ScrollViewProps, StyleSheet } from 'react-native';
import { StaffCard } from './components/StaffCard';
import { mockData, StaffData } from './components';
import { Colors, moderateScale, Sizes, verticalScale } from '@/theme';
import { StaffHeader } from './components/StaffHeader';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import { FilterSchema, FilterSchemaForm } from './schema/filterSchema.schema';
import { useAppBottomSheet } from '@/hooks';
import { FilterBottomSheet } from '@/components/molecules/common';
import { useStaff } from './useStaff';
import { InviteStaff } from './BottomSheets/InviteStaff';
import {
  LegendList,
  LegendListRenderItemProps,
} from '@legendapp/list/react-native';
import { useCallback } from 'react';

export type StaffParams = {};

export const Staff = (_: StaffParams) => {
  const {
    headerProps,
    FilterFields,
    onFilterSubmit,
    filterDefaultValues,
    tabBarHeight,
  } = useStaff();

  const onSubmitPress = (data: FilterSchemaForm) => {
    closeBottomSheet?.();
    onFilterSubmit(data);
  };
  const { BottomSheet, openBottomSheet, closeBottomSheet } = useAppBottomSheet({
    children: (
      <FilterBottomSheet
        onSubmit={onSubmitPress}
        schema={FilterSchema}
        defaultValues={filterDefaultValues}
        fields={FilterFields}
      />
    ),
  });

  const closeSheet = () => closeInviteStaff?.();
  const {
    BottomSheet: InviteStaffSheet,
    openBottomSheet: openInviteStaff,
    closeBottomSheet: closeInviteStaff,
  } = useAppBottomSheet({
    children: <InviteStaff closeSheet={closeSheet} />,
  });

  const renderItem = useCallback(
    ({ item }: LegendListRenderItemProps<StaffData>) => <StaffCard {...item} />,
    [],
  );

  const ListHeaderComponent = useCallback(
    () => (
      <StaffHeader
        {...headerProps}
        onPress={openInviteStaff}
        openBottomSheet={openBottomSheet}
      />
    ),
    [openInviteStaff, openBottomSheet, headerProps],
  );

  const renderScrollcomponent = useCallback(
    (props: ScrollViewProps) => <KeyboardAwareScrollView {...props} />,
    [],
  );

  return (
    <>
      <LegendList
        data={mockData}
        keyExtractor={item => String(item?.id)}
        ListHeaderComponent={ListHeaderComponent}
        stickyHeaderIndices={[0]}
        renderScrollComponent={renderScrollcomponent}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.contentContainer,
          { paddingBottom: tabBarHeight },
        ]}
      />
      {BottomSheet}
      {InviteStaffSheet}
    </>
  );
};

const styles = StyleSheet.create({
  contentContainer: {
    gap: verticalScale(Sizes.lg),
    backgroundColor: Colors.background,
    paddingHorizontal: moderateScale(Sizes.sm),
    paddingTop: moderateScale(Sizes.sm),
    flexGrow: 1,
  },
});
