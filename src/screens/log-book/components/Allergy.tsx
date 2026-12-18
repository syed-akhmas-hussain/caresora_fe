import { AppIconButtonProps } from '@/components/atoms';
import { Colors, moderateScale, Sizes, verticalScale } from '@/theme';
import { FlatList, ListRenderItemInfo, StyleSheet } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import { PatientCareProps } from '../PatientCareAndContacts';
import { useAppBottomSheet } from '@/hooks';
import { PatientDetailCard } from './PatientDetailCard';
import { useAllergy } from './useAllergy';
import { AllergyEditSheet } from './BottomSheets/AllergyEditSheet';

export const Allergy = ({ data }: PatientCareProps<string>) => {
  //later pass id in params and make api call
  const { tabBarHeight, selectedAllergy, setSelectedAllergy } = useAllergy();
  const closeEditSheet = () => closeBottomSheet?.();
  const { BottomSheet, openBottomSheet, closeBottomSheet } = useAppBottomSheet({
    children: (
      <AllergyEditSheet
        allergy={selectedAllergy}
        closeEditSheet={closeEditSheet}
      />
    ),
  });

  const renderItem = ({ item }: ListRenderItemInfo<string>) => {
    const onPress = () => {
      setSelectedAllergy(item);
      openBottomSheet?.();
    };
    const btnConfig: AppIconButtonProps = {
      iconName: 'Edit',
      onPress,
    };
    return <PatientDetailCard btnConfig={btnConfig} itemName={item} />;
  };

  return (
    <>
      <FlatList
        data={data}
        keyExtractor={(item, index) => String(item) + String(index)}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.contentContainer,
          { paddingBottom: tabBarHeight + Sizes._2xs },
        ]}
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
  contentContainer: {
    gap: verticalScale(Sizes.lg),
    backgroundColor: Colors.background,
    paddingHorizontal: moderateScale(Sizes._2xs),
    paddingTop: moderateScale(Sizes.sm),
    flexGrow: 1,
  },
  leftIcon: {
    backgroundColor: Colors.badge.error.background,
    borderRadius: 999,
    padding: moderateScale(Sizes.lg),
  },
});
