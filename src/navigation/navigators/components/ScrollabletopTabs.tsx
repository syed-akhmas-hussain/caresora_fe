import { ReactNode } from 'react';
import { FlatList, FlatListProps, StyleSheet, View } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import { Colors, moderateScale, Sizes, verticalScale } from '@/theme';
import { PillTabs } from '@/navigation/navigators/components/PillsTopTabs';

type InternalRow<T> =
  | { kind: 'tabs'; id: 'tabs' }
  | { kind: 'item'; id: string; data: T };

export type ScrollableTopTabProps<T, Tabs> = {
  data: T[];

  tabs: readonly Tabs[];
  selectedTab: Tabs;
  onTabChange: (t: Tabs) => void;
  children: ReactNode;
} & FlatListProps<T>;
export const ScrollableTopTab = <T, Tabs extends string>({
  data,
  stickyHeaderIndices = [1],
  showsVerticalScrollIndicator = false,
  contentContainerStyle = {},
  ListHeaderComponent,
  renderScrollComponent,
  initialNumToRender = 10,
  maxToRenderPerBatch = 10,
  windowSize = 7,
  removeClippedSubviews = true,
  tabs,
  selectedTab,
  onTabChange,
  children,
}: ScrollableTopTabProps<T, Tabs>) => {
  const rows: InternalRow<T>[] = [
    { kind: 'tabs', id: 'tabs' },
    ...data.map((item, index) => ({
      kind: 'item' as const,
      id: String(
        typeof item === 'object' && item && 'key' in item
          ? item.key
          : typeof item === 'object' && item && 'id' in item
          ? item.id
          : index,
      ),
      data: item,
    })),
  ];

  return (
    <FlatList
      data={rows}
      stickyHeaderIndices={stickyHeaderIndices}
      showsVerticalScrollIndicator={showsVerticalScrollIndicator}
      ListHeaderComponent={ListHeaderComponent}
      renderScrollComponent={
        !renderScrollComponent
          ? props => <KeyboardAwareScrollView {...props} />
          : renderScrollComponent
      }
      renderItem={({ item }) => {
        switch (item.kind) {
          case 'tabs':
            return (
              <PillTabs
                tabs={tabs}
                value={selectedTab}
                onChange={onTabChange}
              />
            );
          case 'item':
            return <View style={styles.logWrap}>{children}</View>;
        }
      }}
      initialNumToRender={initialNumToRender}
      maxToRenderPerBatch={maxToRenderPerBatch}
      windowSize={windowSize}
      removeClippedSubviews={removeClippedSubviews}
      contentContainerStyle={[styles.contentContainer, contentContainerStyle]}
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
  },
});
