import { useMemo, useState } from 'react';
import { PatientCareProps } from '../PatientCareAndContacts';
import { emergencyContacts } from './types';
import {
  HandleLayoutProvider,
  ScrollProvider,
  useAppBottomSheet,
  useTabBarHeight,
} from '@/hooks';
import { FlatList, ListRenderItemInfo, StyleSheet } from 'react-native';
import { AppIconButtonProps, AppText } from '@/components/atoms';
import { openDialer } from '@/utils/utils';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import { Colors, moderateScale, Sizes, verticalScale } from '@/theme';
import { PatientDetailCard } from './PatientDetailCard';
import z from 'zod';
import { DynamicForm, Fields } from '@/components/molecules/form';

export type EmergencyEditSheetProps = {
  emergencyContact?: emergencyContacts;
  closeEditSheet?: () => void;
};

export const EmergencySchema = z.object({
  name: z
    .string()
    .optional()
    .refine(
      val => val && val?.length >= 2,
      'Name must be of at least 2 characters',
    ),
  phone: z.object({
    phoneNumber: z
      .string()
      .regex(
        /^(03\d{9}|0[2-9]\d{8,10})$/,
        'Enter a valid Pakistani phone number',
      ),
    countryCode: z.string(),
    callingCode: z.string(),
  }),
  relation: z
    .string()
    .optional()
    .refine(
      val => val && val?.length >= 3,
      'Relation must be at least of 3 characters',
    ),
});

export type EmergencyFormValues = z.infer<typeof EmergencySchema>;

export const EmergencyEditSheet = ({
  emergencyContact,
  closeEditSheet,
}: EmergencyEditSheetProps) => {
  const defaultValues: EmergencyFormValues = useMemo(() => {
    const isEdit = !!emergencyContact;
    return {
      name: isEdit ? emergencyContact?.name : '',
      phone: isEdit
        ? { ...emergencyContact?.contact }
        : {
            phoneNumber: '',
            callingCode: '',
            countryCode: '',
          },
      relation: isEdit ? emergencyContact?.relation : '',
    };
  }, [emergencyContact]);

  const fields = useMemo(
    () =>
      [
        {
          name: 'name',
          fieldType: 'TEXT',
        },
        {
          name: 'relation',
          fieldType: 'TEXT',
        },
        {
          name: 'phone',
          fieldType: 'PHONE',
        },
      ] as const satisfies Fields<EmergencyFormValues>[],
    [],
  );

  const onSubmit = (data: EmergencyFormValues) => {
    console.log(data);
    closeEditSheet?.();
  };
  return (
    <ScrollProvider>
      <HandleLayoutProvider>
        <DynamicForm
          fields={fields}
          schema={EmergencySchema}
          defaultValues={defaultValues}
          onSubmit={onSubmit}
          clearBtn={{
            title: 'Clear',
          }}
        />
      </HandleLayoutProvider>
    </ScrollProvider>
  );
};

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
