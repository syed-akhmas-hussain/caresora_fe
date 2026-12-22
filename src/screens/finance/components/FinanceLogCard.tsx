import {
  AppColumn,
  AppIconButtonProps,
  AppRow,
  AppText,
} from '@/components/atoms';
import { Colors, Sizes, verticalScale } from '@/theme';
import { StyleSheet } from 'react-native';
import { FinanceLogCardProps } from './types';
import { Card } from '@/components/molecules/common';
import { formatDateTime } from '@/utils/utils';
import { memo } from 'react';

export const FinanceLogCard = memo(({ item, onPress }: FinanceLogCardProps) => {
  const { logType, logDetails, date, amount } = item;

  const isMoneyOut = amount < 0;
  const modifiedAmount = isMoneyOut ? amount * -1 : amount;

  const btnConfig: AppIconButtonProps = {
    onPress: () => onPress(item),
    iconName: 'Edit',
    iconSize: 16,
    iconShape: 'circle',
  };

  return (
    <Card btnConfig={btnConfig}>
      <AppRow rowStyle={styles.container} justifyContent="space-between">
        <AppColumn columnStyle={styles.textContainer}>
          <AppText.Title style={styles.typeText}>{logType}</AppText.Title>
          <AppText.Caption style={styles.detailText}>
            {logDetails} .{formatDateTime('date', date)}
          </AppText.Caption>
        </AppColumn>
        <AppText.Label
          style={[
            styles.typeText,
            styles.amountText,
            isMoneyOut ? styles.moneyOut : styles.moneyIn,
          ]}
        >
          {isMoneyOut ? '-' : '+'} PKR {modifiedAmount.toLocaleString()}
        </AppText.Label>
      </AppRow>
    </Card>
  );
});

const styles = StyleSheet.create({
  container: {
    alignItems: 'stretch',
  },
  typeText: {
    fontWeight: 'bold',
    alignSelf: 'flex-start',
  },
  detailText: {
    color: Colors.text.secondary,
  },
  textContainer: {
    gap: verticalScale(Sizes.xs),
    flexShrink: 1,
    flexWrap: 'wrap',
  },
  amountText: {
    alignSelf: 'center',
  },
  moneyOut: {
    color: Colors.border.error,
  },
  moneyIn: {
    color: Colors.primary,
  },
});
