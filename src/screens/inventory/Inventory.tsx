import { PillTabs } from '@/navigation/navigators/components/PillsTopTabs';
import { ScrollViewProps, StyleSheet } from 'react-native';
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
import {
  FilterBottomSheet,
  VirtualizedList,
} from '@/components/molecules/common';
import { TABS, TABS_ROW_INDEX, useInventory } from './useInventory';
import { InventoryCardEdit } from './BottomSheets/InventoryCardEdit';
import { LegendListRenderItemProps } from '@legendapp/list/react-native';
import { useCallback, useMemo } from 'react';

export type InventoryParams = {};

export const Inventory = (_: InventoryParams) => {
  const {
    onFilterSubmit,
    filterDefaultValues,
    FilterFields,
    legendListRef,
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
  const onOpenEditBottomSheet = useCallback(
    (data: InventoryItem | null = null) => {
      setSelectedLog(data);
      openInventoryLogSheet();
    },
    [openInventoryLogSheet, setSelectedLog],
  );

  const onBtnPress = useCallback(
    () => onOpenEditBottomSheet(),
    [onOpenEditBottomSheet],
  );

  const renderItem = useCallback(
    ({ item }: LegendListRenderItemProps<InventoryItem>) => (
      <InventoryCard item={item} onPress={onOpenEditBottomSheet} />
    ),
    [onOpenEditBottomSheet],
  );
  const ListHeaderComponent = useMemo(
    () => (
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
    ),
    [tab, setTab, onBtnPress, openBottomSheet, onSearchSubmit],
  );
  const renderScroll = useCallback(
    (props: ScrollViewProps) => <KeyboardAwareScrollView {...props} />,
    [],
  );
  return (
    <>
      <VirtualizedList<InventoryItem>
        ref={legendListRef}
        data={currTabData}
        keyExtractor={r => String(r.id)}
        renderItem={renderItem}
        stickyHeaderIndices={[TABS_ROW_INDEX]}
        ListHeaderComponent={ListHeaderComponent}
        renderScrollComponent={renderScroll}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.contentContainer,
          { paddingBottom: tabBarHeight + Sizes._2xs },
        ]}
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
    paddingHorizontal: moderateScale(Sizes.sm),
    paddingTop: moderateScale(Sizes.sm),
  },
});
