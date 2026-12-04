import { FlatList, ListRenderItemInfo, StyleSheet } from 'react-native';
import { StaffCard } from './components/StaffCard';
import { mockData, StaffData } from './components';
import { Colors, moderateScale, Sizes, verticalScale } from '@/theme';
import { StaffHeader } from './components/StaffHeader';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
export type StaffParams = {};

export const Staff = (_: StaffParams) => {
  const headerProps = {
    onDutyCount: mockData.filter(staff => staff.status.isClockedIn).length,
    total: mockData.length,
  };
  const renderItem = ({ item }: ListRenderItemInfo<StaffData>) => (
    <StaffCard key={item?.id} {...item} />
  );
  return (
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
