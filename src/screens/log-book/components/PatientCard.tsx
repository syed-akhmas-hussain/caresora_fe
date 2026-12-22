import { AppBadge, AppDivider, AppRow, AppText } from '@/components/atoms';
import { Colors, moderateScale, Sizes } from '@/theme';
import { appendOpacity, getFirstLetter } from '@/utils/utils';
import { StyleSheet, View } from 'react-native';
import { mock_data } from './mockData';
import { PropertyMappedCard } from './ProprtyMappedCard';
import { Card } from '@/components/molecules/common';
import { PatientCardProps } from './types';

export const PatientCard = ({ onPress }: PatientCardProps) => {
  return (
    <Card btnConfig={{ onPress, iconName: 'Edit' }}>
      <AppRow
        justifyContent="space-between"
        rowStyle={[styles.fullWidth, styles.propertyRowStyle]}
      >
        {/*badge and details */}
        <View style={styles.nameBadge}>
          <AppText.SectionHeading style={styles.abreviatedName}>
            {getFirstLetter(mock_data.patient.name)}
          </AppText.SectionHeading>
        </View>

        <AppText.SecondaryTitle>
          {mock_data.patient.name}
        </AppText.SecondaryTitle>
        <AppBadge
          color={appendOpacity(Colors.status.error, 0.1)}
          textColor={Colors.status.error}
        >
          {mock_data.patient.bloodGroup}
        </AppBadge>
        <AppBadge color={Colors.text.disabled} textColor={Colors.text.primary}>
          {mock_data.patient.age} yrs
        </AppBadge>
      </AppRow>
      <AppText.Caption numberOfLines={2}>
        {mock_data.patient.disease}
      </AppText.Caption>

      <AppDivider />

      <AppRow rowStyle={[styles.fullWidth, styles.propertyRowStyle]}>
        <PropertyMappedCard
          name="Emergency Contacts"
          properties={mock_data.emergencyContacts}
        />
        <AppRow rowStyle={styles.propertyRowStyle}>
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
    </Card>
  );
};

const styles = StyleSheet.create({
  propertyRowStyle: {
    flexWrap: 'wrap',
  },
  fullWidth: {
    flexGrow: 1,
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
});
