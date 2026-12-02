import {
  AppBadge,
  AppColumn,
  AppDivider,
  AppIconButton,
  AppRow,
  AppText,
} from '@/components/atoms';
import { Colors, moderateScale, Sizes } from '@/theme';
import { appendOpacity, getFirstLetter } from '@/utils/utils';
import { StyleSheet, View } from 'react-native';
import { mock_data } from './mockData';
import { PropertyMappedCard } from './ProprtyMappedCard';

export const PatientCard = () => {
  return (
    <AppColumn columnStyle={styles.patientCard}>
      <AppRow justifyContent="space-between" rowStyle={styles.fullWidth}>
        {/*badge and details */}
        <View style={styles.nameBadge}>
          <AppText.SectionHeading style={styles.abreviatedName}>
            {getFirstLetter(mock_data.patient.name)}
          </AppText.SectionHeading>
        </View>

        <AppText.LargeHeading>{mock_data.patient.name}</AppText.LargeHeading>
        {/*Edit icon */}
        <AppIconButton
          iconName="Edit"
          onPress={() => {}}
          borderless
          containerStyle={styles.editIcon}
        />
      </AppRow>

      <AppRow justifyContent="space-between">
        <AppRow>
          <AppColumn>
            {/* patient details */}
            <AppRow>
              <AppBadge
                color={appendOpacity(Colors.status.error, 0.1)}
                textColor={Colors.status.error}
              >
                {mock_data.patient.bloodGroup}
              </AppBadge>
              <AppBadge
                color={Colors.text.disabled}
                textColor={Colors.text.primary}
              >
                {mock_data.patient.age} yrs
              </AppBadge>
            </AppRow>
            <AppText.Caption numberOfLines={2}>
              {mock_data.patient.disease}
            </AppText.Caption>
          </AppColumn>
        </AppRow>
      </AppRow>

      <AppDivider />

      <AppRow rowStyle={[styles.fullWidth, styles.propertyRowStyle]}>
        <PropertyMappedCard
          name="Emergency Contacts"
          properties={mock_data.emergencyContacts}
          fullWidth
        />
        <AppRow>
          <PropertyMappedCard
            name="Allergies"
            properties={mock_data.allergies}
          />
          <PropertyMappedCard
            name="Physician"
            properties={mock_data.physician}
          />
        </AppRow>
      </AppRow>
    </AppColumn>
  );
};

const styles = StyleSheet.create({
  propertyRowStyle: {
    flexWrap: 'wrap',
  },
  fullWidth: {
    width: '100%',
  },
  nameBadge: {
    padding: moderateScale(Sizes.sm),
    borderRadius: moderateScale(Sizes.sm),
    backgroundColor: appendOpacity(Colors.status.success, 0.4),
    color: Colors.status.success,
  },
  abreviatedName: {
    color: Colors.status.success,
  },
  editIcon: {
    backgroundColor: Colors.text.disabled,
    borderRadius: moderateScale(Sizes.sm),
    padding: moderateScale(Sizes._2xs),
  },
  patientCard: {
    padding: moderateScale(Sizes.sm),
    borderRadius: moderateScale(Sizes.sm),
    borderColor: Colors.border.strong,
    borderWidth: moderateScale(1),
    gap: moderateScale(Sizes.sm),
    backgroundColor: Colors.surface,
  },
});
