import { AppColumn, AppText } from '@/components/atoms';
import { Colors, moderateScale, Sizes } from '@/theme';
import { PropertyMappedCardType } from './types';
import { StyleSheet } from 'react-native';

export const PropertyMappedCard = ({
  name,
  properties,
  fullWidth = false,
}: PropertyMappedCardType) => {
  const itemsCount =
    properties.length > 1 ? `+${properties.length - 1} more` : '';

  const item = properties[0];

  return (
    <AppColumn
      columnStyle={[styles.patientCard, fullWidth && styles.fullwidth]}
    >
      <AppText.Label style={styles.label}>{name}</AppText.Label>

      <AppColumn columnStyle={styles.propertiesRow}>
        {typeof item === 'string' ? (
          <>
            <AppText.Caption>{`${item} `}</AppText.Caption>
            <AppText.Caption>{`${
              itemsCount ? `, ${itemsCount}` : ''
            }`}</AppText.Caption>
          </>
        ) : item && 'relation' in item ? (
          <>
            <AppText.Caption>
              {`${item.name} (${item.relation})`}: {item.contact}
            </AppText.Caption>
            <AppText.Caption>{`${
              itemsCount ? `, ${itemsCount}` : ''
            }`}</AppText.Caption>
          </>
        ) : item ? (
          <>
            <AppText.Caption>
              {item.name}: {item.contact}
            </AppText.Caption>
            <AppText.Caption>{`${
              itemsCount ? `, ${itemsCount}` : ''
            }`}</AppText.Caption>
          </>
        ) : null}
      </AppColumn>
    </AppColumn>
  );
};

const styles = StyleSheet.create({
  patientCard: {
    padding: moderateScale(Sizes.sm),
    borderRadius: moderateScale(Sizes.sm),
    borderColor: Colors.border.strong,
    borderWidth: moderateScale(1),
    gap: moderateScale(Sizes.sm),
    backgroundColor: Colors.background,
    flexGrow: 1,
  },

  label: {
    fontWeight: 'bold',
    color: Colors.text.secondary,
  },

  propertiesRow: {
    flexWrap: 'wrap',
    overflow: 'hidden',
  },
  fullwidth: { width: '100%' },
});
