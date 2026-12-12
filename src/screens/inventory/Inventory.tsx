import { PillTabs } from '@/navigation/navigators/components/PillsTopTabs';
import { useEffect, useRef, useState } from 'react';
import { FlatList, ListRenderItemInfo, StyleSheet, View } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import { Colors, moderateScale, Sizes, verticalScale } from '@/theme';
import { InventoryPillHeader } from './components/InventoryPillHeader';
import { InventoryCard } from '@/screens/inventory/components/InventoryCard';
import { inventoryData, InventoryItem } from './components/inventoryMockData';
import { useAppBottomSheet } from '@/hooks';
import { FilterSchema, FilterSchemaForm } from './schema/filterSchema.schema';
import { Fields } from '@/components/molecules/form';
import { FilterBottomSheet } from '@/components/molecules/common';

export type InventoryParams = {};

const TABS = ['All', 'Medical', 'Kitchen', 'Misc'] as const;
type Tab = (typeof TABS)[number];

const TABS_ROW_INDEX = 0;

export const Inventory = (_: InventoryParams) => {
  const flatListRef = useRef<FlatList<InventoryItem>>(null);
  const [tab, setTab] = useState<Tab>('All'); //onTabChange
  //use onTabChange to set current active tab index
  //make flat list dynamic to accept url so that tab index is used as cache and query refetches onTabChange
  useEffect(() => {
    flatListRef.current?.scrollToOffset({
      offset: 0,
      animated: false,
    });
  }, [tab]);
  //temporary data fix
  const currTabData =
    tab.toLowerCase() === 'all'
      ? inventoryData
      : inventoryData.filter(
          i => i.category.toLowerCase() === tab.toLowerCase(),
        );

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

  const renderItem = ({ item }: ListRenderItemInfo<InventoryItem>) => {
    return (
      <View style={styles.logWrap}>
        <InventoryCard {...item} />
      </View>
    );
  };

  const { BottomSheet, openBottomSheet } = useAppBottomSheet({
    children: (
      <FilterBottomSheet
        onSubmit={onFilterSubmit}
        schema={FilterSchema}
        defaultValues={filterDefaultValues}
        fields={FilterFields}
      />
    ),
  });
  return (
    <>
      <FlatList
        ref={flatListRef}
        data={currTabData}
        keyExtractor={r => String(r.id)}
        stickyHeaderIndices={[TABS_ROW_INDEX]}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.contentContainer}
        ListHeaderComponent={
          <PillTabs
            pillHeaderComponent={<InventoryPillHeader />}
            tabs={TABS}
            value={tab}
            onChange={setTab}
            btnTitle="Item"
            onBtnPress={() => {}}
            openBottomSheet={openBottomSheet}
          />
        }
        renderScrollComponent={props => <KeyboardAwareScrollView {...props} />}
        renderItem={renderItem}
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
  logWrap: { marginBottom: moderateScale(Sizes.sm) },
  contentContainer: {
    gap: verticalScale(Sizes.lg),
    backgroundColor: Colors.background,
    paddingHorizontal: moderateScale(Sizes._2xs),
    paddingTop: moderateScale(Sizes.sm),
    flexGrow: 1,
  },
});
