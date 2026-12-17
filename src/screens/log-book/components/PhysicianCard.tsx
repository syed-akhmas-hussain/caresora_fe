import { personContact } from './types';
import { PatientCareProps } from '../PatientCareAndContacts';
import { FlatList, ListRenderItemInfo, StyleSheet } from 'react-native';
import { AppIconButtonProps, AppText } from '@/components/atoms';
import { PatientDetailCard } from './PatientDetailCard';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import { Colors, moderateScale, Sizes, verticalScale } from '@/theme';
import { openDialer } from '@/utils/utils';
import {
  HandleLayoutProvider,
  ScrollProvider,
  useAppBottomSheet,
  useTabBarHeight,
} from '@/hooks';
import { useMemo, useState } from 'react';
import { DynamicForm, Fields } from '@/components/molecules/form';
import {
  PhysicianFormValues,
  PhysicianSchema,
} from '../schema/physician.schema';

export type PhysicianEditSheetProps = {
  physician?: personContact;
  closeEditSheet?: () => void;
};

export const PhysicianEditSheet = ({
  physician,
  closeEditSheet,
}: PhysicianEditSheetProps) => {
  const defaultValues: PhysicianFormValues = useMemo(() => {
    const isEdit = !!physician;
    return {
      name: isEdit ? physician?.name : '',
      phone: isEdit
        ? { ...physician?.contact }
        : {
            phoneNumber: '',
            countryCode: '',
            callingCode: '',
          },
    };
  }, [physician]);

  console.log('From physician', defaultValues);
  const fields = useMemo(
    () =>
      [
        {
          name: 'name',
          fieldType: 'TEXT',
        },
        {
          name: 'phone',
          fieldType: 'PHONE',
        },
      ] as const satisfies Fields<PhysicianFormValues>[],
    [],
  );

  const onSubmit = (data: PhysicianFormValues) => {
    console.log(data);
    closeEditSheet?.();
  };
  return (
    <ScrollProvider>
      <HandleLayoutProvider>
        <DynamicForm
          fields={fields}
          defaultValues={defaultValues}
          schema={PhysicianSchema}
          onSubmit={onSubmit}
          clearBtn={{
            title: 'Clear',
          }}
        />
      </HandleLayoutProvider>
    </ScrollProvider>
  );
};

export const PhysicianCard = ({
  data: physicians,
}: PatientCareProps<personContact>) => {
  //later pass id in params and make api call
  const [selectedPhysician, setSelectedPhysician] = useState<
    personContact | undefined
  >(undefined);
  const tabBarHeight = useTabBarHeight();

  const closeEditSheet = () => closeBottomSheet?.();
  const { BottomSheet, openBottomSheet, closeBottomSheet } = useAppBottomSheet({
    children: (
      <PhysicianEditSheet
        physician={selectedPhysician}
        closeEditSheet={closeEditSheet}
      />
    ),
  });

  const renderItem = ({ item }: ListRenderItemInfo<personContact>) => {
    const onPress = () => {
      setSelectedPhysician(item);
      openBottomSheet?.();
    };
    const btnConfig: AppIconButtonProps = {
      iconName: 'Edit',
      onPress,
    };
    const itemDescriptiveChild = (
      <AppText.Label>{item?.contact?.phoneNumber}</AppText.Label>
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
        data={physicians}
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
