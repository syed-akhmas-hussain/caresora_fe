import { FlatList, ListRenderItemInfo, StyleSheet } from 'react-native';
import { StaffCard } from './components/StaffCard';
import { mockData, StaffData } from './components';
import { Colors, moderateScale, Sizes, verticalScale } from '@/theme';
import { StaffHeader } from './components/StaffHeader';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import { FilterSchema, FilterSchemaForm } from './schema/filterSchema.schema';
import { Fields } from '@/components/molecules/form';
import { useAppBottomSheet } from '@/hooks';
import { FilterBottomSheet } from '@/components/molecules/common';
export type StaffParams = {};

export const Staff = (_: StaffParams) => {
  const filterDefaultValues: FilterSchemaForm = {
    startDate: undefined,
    endDate: undefined,
  };

  const onFilterSubmit = (data: FilterSchemaForm) => {
    const payload = {
      startDate: data.startDate?.toISOString(),
      endDate: data.endDate?.toISOString(),
    };
    console.log('PAYLOAD: ', payload);
  };

  const FilterFields = [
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
  ] satisfies Fields<FilterSchemaForm>[];

  const { BottomSheet } = useAppBottomSheet({
    children: (
      <FilterBottomSheet
        onSubmit={onFilterSubmit}
        schema={FilterSchema}
        defaultValues={filterDefaultValues}
        fields={FilterFields}
      />
    ),
  });

  const headerProps = {
    onDutyCount: mockData.filter(staff => staff.status.isClockedIn).length,
    total: mockData.length,
  };
  const renderItem = ({ item }: ListRenderItemInfo<StaffData>) => (
    <StaffCard key={item?.id} {...item} />
  );
  return (
    <>
      <FlatList
        data={mockData}
        keyExtractor={item => String(item?.id)}
        ListHeaderComponent={<StaffHeader {...headerProps} />}
        renderScrollComponent={props => <KeyboardAwareScrollView {...props} />}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.contentContainer}
        initialNumToRender={10}
        maxToRenderPerBatch={10}
        windowSize={10}
        removeClippedSubviews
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
    flexGrow: 1,
  },
});
