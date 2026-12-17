import { AppColumn, AppText } from '@/components/atoms';
import { Colors } from '@/theme';
import { PropertyMappedCardType } from './types';
import { StyleSheet } from 'react-native';
import { Card } from '@/components/molecules/common';

export const PropertyMappedCard = ({
  name,
  properties,
  ..._
}: PropertyMappedCardType) => {
  const itemsCount =
    properties.length > 1 ? `+${properties.length - 1} more` : '';

  const item = properties[0];

  return (
    <Card style={styles.patientCard}>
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
              {`${item.name} (${item.relation})`}: {item?.contact?.phoneNumber}
            </AppText.Caption>
            <AppText.Caption>{`${
              itemsCount ? `, ${itemsCount}` : ''
            }`}</AppText.Caption>
          </>
        ) : item ? (
          <>
            <AppText.Caption>
              {item.name}: {item?.contact?.phoneNumber}
            </AppText.Caption>
            <AppText.Caption>{`${
              itemsCount ? `, ${itemsCount}` : ''
            }`}</AppText.Caption>
          </>
        ) : null}
      </AppColumn>
    </Card>
  );
};

const styles = StyleSheet.create({
  patientCard: {
    backgroundColor: Colors.background,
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
