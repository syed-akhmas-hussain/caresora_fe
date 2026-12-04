import { AppText } from '@/components/atoms';
import { FinancialSummaryCardProps } from './types';
import { Colors } from '@/theme';
import { StyleSheet } from 'react-native';
import { Card } from '@/components/molecules/common';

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
    <Card>
      <AppText.Caption style={styles.labelText}>{amountType}</AppText.Caption>
      <AppText.Label style={{ color: amountColor, fontWeight: 'bold' }}>
        PKR {modifiedAmount(amount)}
      </AppText.Label>
    </Card>
  );
};

const styles = StyleSheet.create({
  labelText: {
    color: Colors.text.tertiary,
  },
});
