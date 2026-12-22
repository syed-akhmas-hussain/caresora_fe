import { AppColumn, AppRow, AppText } from '@/components/atoms';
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

      <AppColumn columnStyle={[styles.propertiesRow, styles.wrap]}>
        {typeof item === 'string' ? (
          <AppRow rowStyle={styles.wrap}>
            <AppText.Caption>
              {`${item} ${itemsCount ? `, ${itemsCount}` : ''}`}
            </AppText.Caption>
          </AppRow>
        ) : item && 'relation' in item ? (
          <AppRow rowStyle={styles.wrap}>
            <AppText.Caption>
              {`${item.name} ${item.relation}: ${item?.contact?.phoneNumber}${
                itemsCount ? `, ${itemsCount}` : ''
              }`}
            </AppText.Caption>
          </AppRow>
        ) : item ? (
          <AppRow rowStyle={styles.wrap}>
            <AppText.Caption>{`${item.name}: ${item?.contact?.phoneNumber} ${
              itemsCount ? `, ${itemsCount}` : ''
            }`}</AppText.Caption>
          </AppRow>
        ) : null}
      </AppColumn>
    </Card>
  );
};

const styles = StyleSheet.create({
  patientCard: {
    backgroundColor: Colors.background,
    alignSelf: 'stretch',
  },

  label: {
    fontWeight: 'bold',
    color: Colors.text.secondary,
  },

  propertiesRow: {
    overflow: 'hidden',
    alignSelf: 'stretch',
  },
  wrap: {
    flexWrap: 'wrap',
  },
});
