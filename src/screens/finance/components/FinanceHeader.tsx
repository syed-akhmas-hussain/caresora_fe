import { AppColumn, AppRow } from '@/components/atoms';
import { Colors, moderateScale, Sizes, verticalScale } from '@/theme';
import { StyleSheet } from 'react-native';
import { FinancialSummaryCard } from './FinancialSummaryCard';
import { ExpenseBreakDownCard } from './ExpenseBreakDownCard';
import { summary_Mock } from './FinanceLogMock';
import { FinanceHeaderProp } from './types';

export const FinanceHeader = ({ onLayout }: FinanceHeaderProp) => {
  return (
    <AppColumn columnStyle={styles.contentContainer} onLayout={onLayout}>
      <AppRow rowStyle={styles.rowStyle}>
        {summary_Mock.map((item, index) => (
          <FinancialSummaryCard
            key={index + String(Math.floor(item.amount))}
            amountType={item.amountType}
            amount={item.amount}
          />
        ))}
      </AppRow>
      <ExpenseBreakDownCard />
    </AppColumn>
  );
};

const styles = StyleSheet.create({
  contentContainer: {
    gap: verticalScale(Sizes.lg),
    paddingHorizontal: moderateScale(Sizes._2xs),
    paddingTop: moderateScale(Sizes.sm),
    alignItems: 'flex-start',
    backgroundColor: Colors.background,
  },
  rowStyle: {
    flexWrap: 'wrap',
  },
});
