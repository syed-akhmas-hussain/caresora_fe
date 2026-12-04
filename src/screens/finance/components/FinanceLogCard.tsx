import { AppColumn, AppRow, AppText } from '@/components/atoms';
import { Colors, Sizes, verticalScale } from '@/theme';
import { StyleSheet } from 'react-native';
import { FinanceLogCardProps } from './types';
import { Card } from '@/components/molecules/common';

export const FinanceLogCard = ({
  logType,
  logDetails,
  date,
  amount,
}: FinanceLogCardProps) => {
  const isMoneyOut = amount < 0;
  const modifiedAmount = isMoneyOut ? amount * -1 : amount;
  return (
    <Card>
      <AppRow rowStyle={styles.container} justifyContent="space-between">
        <AppColumn columnStyle={styles.textContainer}>
          <AppText.Title style={styles.typeText}>{logType}</AppText.Title>
          <AppText.Caption style={styles.detailText}>
            {logDetails} . {date}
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
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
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
