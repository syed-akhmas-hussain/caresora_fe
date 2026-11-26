import {
  AppBadge,
  AppColumn,
  AppDivider,
  AppIconButton,
  AppRow,
  AppText,
} from '@/components/atoms';
import { Colors, moderateScale, Sizes } from '@/theme';
import { StyleSheet, View } from 'react-native';
type personContact = {
  name: string;
  contact: string;
};
type emergencyContacts = personContact & {
  relation: string;
};
type patientData = {
  name: string;
  bloodGroup: string;
  age: number;
  disease: string;
};
type MockData = {
  patient: patientData;
  allergies: string[];
  physician: personContact[];
  emergencyContacts: emergencyContacts[];
};
const mock_data: MockData = {
  patient: {
    name: 'Tariq Mahmood',
    bloodGroup: 'O+',
    age: 74,
    disease: 'Post-stroke recovery & hypertension management',
  },
  allergies: ['Penicillin', 'Sulfa drugs'],
  physician: [{ name: 'Dr. Ayesha Khan', contact: '+923005550192' }],
  emergencyContacts: [
    { name: 'Ali Khan', relation: 'Son', contact: '+923001234567' },
    { name: 'Samina Mahmood', relation: 'Daughter', contact: '+923009876543' },
  ],
};
const getFirstLetter = (name: string) =>
  name
    .split(' ')
    .map(word => word[0])
    .join('');

const getOpacityHex = (opacity: number) =>
  Math.round(opacity * 255)
    .toString(16)
    .padStart(2, '0');

type PropertyMappedCardType = {
  name: string;
  properties: string[] | personContact[] | emergencyContacts[];
};
const PropertyMappedCard = ({ name, properties }: PropertyMappedCardType) => {
  return (
    <AppColumn
      columnStyle={[
        styles.patientCard,
        styles.fullWidth,
        { backgroundColor: Colors.background },
      ]}
    >
      <AppText.Label
        style={{ fontWeight: 'bold', color: Colors.text.secondary }}
      >
        {name}
      </AppText.Label>
      <AppRow rowStyle={{ flexWrap: 'wrap', overflow: 'hidden' }}>
        {properties.map((property, index) => {
          if (typeof property === 'string') {
            return <AppText.Caption key={index}>{property}</AppText.Caption>;
          } else if ('relation' in property) {
            return (
              <AppText.Caption key={index}>
                {`${property.name} (${property.relation})`}: {property.contact}
              </AppText.Caption>
            );
          } else {
            return (
              <AppText.Caption key={index}>
                {property.name}: {property.contact}
              </AppText.Caption>
            );
          }
        })}
      </AppRow>
    </AppColumn>
  );
};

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
        <AppRow rowStyle={{}}>
          <AppColumn columnStyle={{}}>
            {/* patient details */}
            <AppRow>
              <AppBadge
                color={`${Colors.status.error}${getOpacityHex(0.1)}`}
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

      <AppColumn columnStyle={styles.fullWidth}>
        <PropertyMappedCard name="Allergies" properties={mock_data.allergies} />
        <PropertyMappedCard name="Physician" properties={mock_data.physician} />
        <PropertyMappedCard
          name="Emergency Contacts"
          properties={mock_data.emergencyContacts}
        />
      </AppColumn>
    </AppColumn>
  );
};
const styles = StyleSheet.create({
  fullWidth: {
    width: '100%',
  },
  nameBadge: {
    padding: moderateScale(Sizes.sm),
    borderRadius: moderateScale(Sizes.sm),
    backgroundColor: `${Colors.status.success}${getOpacityHex(0.4)}`,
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
