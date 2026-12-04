import { PillTabs } from '@/navigation/navigators/components/PillsTopTabs';
import { useEffect, useRef, useState } from 'react';
import { FlatList, ListRenderItemInfo, StyleSheet, View } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import { Colors, moderateScale, Sizes, verticalScale } from '@/theme';
import { InventoryPillHeader } from './components/InventoryPillHeader';
import { InventoryCard } from '@/screens/inventory/components/InventoryCard';
import { inventoryData, InventoryItem } from './components/inventoryMockData';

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

  const renderItem = ({ item }: ListRenderItemInfo<InventoryItem>) => {
    return (
      <View style={styles.logWrap}>
        <InventoryCard {...item} />
      </View>
    );
  };
  return (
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
        />
      }
      renderScrollComponent={props => <KeyboardAwareScrollView {...props} />}
      renderItem={renderItem}
      initialNumToRender={10}
      maxToRenderPerBatch={10}
      windowSize={10}
      removeClippedSubviews
    />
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
