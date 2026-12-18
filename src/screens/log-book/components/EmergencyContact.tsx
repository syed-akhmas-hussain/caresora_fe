import { useState } from 'react';
import { PatientCareProps } from '../PatientCareAndContacts';
import { emergencyContacts } from './types';
import { useAppBottomSheet, useTabBarHeight } from '@/hooks';
import { FlatList, ListRenderItemInfo, StyleSheet } from 'react-native';
import { AppIconButtonProps, AppText } from '@/components/atoms';
import { openDialer } from '@/utils/utils';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import { Colors, moderateScale, Sizes, verticalScale } from '@/theme';
import { PatientDetailCard } from './PatientDetailCard';
import { EmergencyEditSheet } from './BottomSheets/EmergencyEditSheet';

export const EmergencyContact = ({
  data: emergencyContactsList,
}: PatientCareProps<emergencyContacts>) => {
  //later pass id in params and make api call
  const [selectedContact, setSelectedContact] = useState<
    emergencyContacts | undefined
  >(undefined);
  const tabBarHeight = useTabBarHeight();

  const closeEditSheet = () => closeBottomSheet?.();
  const { BottomSheet, openBottomSheet, closeBottomSheet } = useAppBottomSheet({
    children: (
      <EmergencyEditSheet
        emergencyContact={selectedContact}
        closeEditSheet={closeEditSheet}
      />
    ),
  });

  const renderItem = ({ item }: ListRenderItemInfo<emergencyContacts>) => {
    const onPress = () => {
      setSelectedContact(item);
      openBottomSheet?.();
    };
    const btnConfig: AppIconButtonProps = {
      iconName: 'Edit',
      onPress,
    };
    const itemDescriptiveChild = (
      <>
        <AppText.Label>{item?.relation}</AppText.Label>
        <AppText.Label>{item?.contact?.phoneNumber}</AppText.Label>
      </>
    );
    const onPressOfRightIcon = () => openDialer(item?.contact?.phoneNumber);
    return (
      <PatientDetailCard
        btnConfig={btnConfig}
        itemName={item?.name}
        itemDescriptiveChild={itemDescriptiveChild}
        leftIcon="Stethoscope"
        rightIcon="Phone"
        onPressOfRightIcon={onPressOfRightIcon}
      />
    );
  };

  return (
    <>
      <FlatList
        data={emergencyContactsList}
        keyExtractor={item => String(item?.id)}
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
});
