import { AppIcon, AppPressable, AppText } from '@/components/atoms';
import { AppScreen } from '@/components/layout';
import { DynamicForm } from '@/components/molecules/form';
import { HandleLayoutProvider, ScrollProvider } from '@/hooks';
import {
  LOG_BOOK_STACK_SCREENS,
  LogBookStackParamList,
} from '@/navigation/navigators';
import { Colors, moderateScale, scale, Sizes, verticalScale } from '@/theme';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { StyleSheet } from 'react-native';
import { PatientSchema } from './schema/patientProfileSchema';
import { PATIENT_CARE, usePatientProfile } from './usePatientProfile';

export type PatientProfileProps = NativeStackScreenProps<
  LogBookStackParamList,
  LOG_BOOK_STACK_SCREENS.PATIENT_PROFILE
>;

export const PatientProfile = ({
  navigation,
  route: { params: patient },
}: PatientProfileProps) => {
  const { defaultValues, fields } = usePatientProfile(patient);

  const onPress = (i: PATIENT_CARE) =>
    navigation.navigate(LOG_BOOK_STACK_SCREENS.PATIENT_CONTACTS_ANDCARE, {
      id: patient?.id,
      type: i,
    });

  return (
    <ScrollProvider>
      <HandleLayoutProvider>
        <AppScreen scrollable>
          <DynamicForm
            schema={PatientSchema}
            fields={fields}
            defaultValues={defaultValues}
            onSubmit={data => console.log(data)}
            clearBtn={{
              title: 'Clear',
            }}
          />
          {Object.values(PATIENT_CARE).map(i => (
            <AppPressable
              key={i}
              style={styles.card}
              onPress={() => onPress(i)}
            >
              <AppText.Label style={styles.textStyles}>{i}</AppText.Label>
              <AppIcon
                name="ChevronRight"
                size={20}
                color={Colors.badge.warning.text}
              />
            </AppPressable>
          ))}
        </AppScreen>
      </HandleLayoutProvider>
    </ScrollProvider>
  );
};

const styles = StyleSheet.create({
  card: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: Colors.badge.warning.background,
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: verticalScale(Sizes.sm),
    paddingHorizontal: scale(Sizes.sm),
    borderRadius: moderateScale(Sizes.xs),
  },
  textStyles: {
    color: Colors.badge.warning.text,
  },
});
