import { AppColumn, AppText } from '@/components/atoms';
import { FinancialSummaryCardProps } from './types';
import { Colors, moderateScale, Sizes } from '@/theme';
import { StyleSheet } from 'react-native';

export const FinancialSummaryCard = ({
  amountType,
  amount,
}: FinancialSummaryCardProps) => {
  const amountColorMap = {
    'Money In': Colors.primary,
    'Money Out': Colors.border.error,
    Balance: Colors.text.primary,
  };
  const amountColor = amountColorMap[amountType] || 'black';
  const modifiedAmount = (amount: number) => {
    if (amount / 1000 > 1 && amount < 1000000)
      return (amount / 1000).toFixed(2) + 'K';
    else if (amount / 1000000 > 1) return (amount / 1000000).toFixed(2) + 'M';
    else return amount.toFixed(2);
  };
  return (
    <AppColumn columnStyle={styles.columnStyle}>
      <AppText.Caption style={styles.labelText}>{amountType}</AppText.Caption>
      <AppText.Label style={{ color: amountColor, fontWeight: 'bold' }}>
        PKR {modifiedAmount(amount)}
      </AppText.Label>
    </AppColumn>
  );
};

const styles = StyleSheet.create({
  columnStyle: {
    borderRadius: moderateScale(Sizes.md),
    borderWidth: 1,
    borderColor: Colors.border.default,
    backgroundColor: Colors.surface,
    padding: moderateScale(Sizes.sm),
  },
  labelText: {
    color: Colors.text.tertiary,
  },
});
