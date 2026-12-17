import { PillTabs } from '@/navigation/navigators/components/PillsTopTabs';
import { FlatList, ListRenderItemInfo, StyleSheet } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import { Colors, moderateScale, Sizes, verticalScale } from '@/theme';
import { InventoryPillHeader } from './components/InventoryPillHeader';
import { InventoryCard } from '@/screens/inventory/components/InventoryCard';
import { InventoryItem } from './components/inventoryMockData';
import { useAppBottomSheet } from '@/hooks';
import {
  FilterSchema,
  InventoryFilterSchemaForm,
} from './schema/filterSchema.schema';
import { FilterBottomSheet } from '@/components/molecules/common';
import { TABS, TABS_ROW_INDEX, useInventory } from './useInventory';
import { InventoryCardEdit } from './BottomSheets/InventoryCardEdit';

export type InventoryParams = {};

export const Inventory = (_: InventoryParams) => {
  const {
    onFilterSubmit,
    filterDefaultValues,
    FilterFields,
    flatListRef,
    currTabData,
    tab,
    setTab,
    selectedLog,
    setSelectedLog,
    onSearchSubmit,
    tabBarHeight,
  } = useInventory();

  const onSubmit = (data: InventoryFilterSchemaForm) => {
    closeBottomSheet?.();
    onFilterSubmit(data);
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

  const closeSheet = () => closeInventoryLogSheet?.();
  const {
    BottomSheet: InvemtoryLogEditSheet,
    openBottomSheet: openInventoryLogSheet,
    closeBottomSheet: closeInventoryLogSheet,
  } = useAppBottomSheet({
    children: (
      <InventoryCardEdit currentLog={selectedLog} closeSheet={closeSheet} />
    ),
    scrollable: true,
  });

  const renderItem = ({ item }: ListRenderItemInfo<InventoryItem>) => (
    <InventoryCard {...item} onPress={() => onOpenEditBottomSheet(item)} />
  );

  const onOpenEditBottomSheet = (data: InventoryItem | null = null) => {
    setSelectedLog(data);
    openInventoryLogSheet();
  };

  const onBtnPress = () => onOpenEditBottomSheet();
  const ListHeaderComponent = (
    <PillTabs
      pillHeaderComponent={<InventoryPillHeader />}
      tabs={TABS}
      value={tab}
      onChange={setTab}
      btnTitle="Item"
      onBtnPress={onBtnPress}
      openBottomSheet={openBottomSheet}
      onSearchSubmit={onSearchSubmit}
      searchbarPlaceholder="Search Inventory items..."
    />
  );
  return (
    <>
      <FlatList
        ref={flatListRef}
        data={currTabData}
        keyExtractor={r => String(r.id)}
        stickyHeaderIndices={[TABS_ROW_INDEX]}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.contentContainer,
          { paddingBottom: tabBarHeight + Sizes._2xs },
        ]}
        ListHeaderComponent={ListHeaderComponent}
        renderScrollComponent={props => <KeyboardAwareScrollView {...props} />}
        renderItem={renderItem}
        initialNumToRender={10}
        maxToRenderPerBatch={10}
        windowSize={10}
        removeClippedSubviews
      />
      {BottomSheet}
      {InvemtoryLogEditSheet}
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
