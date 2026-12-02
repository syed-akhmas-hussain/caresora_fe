import { AppRow } from '@/components/atoms';
import { FinancialSummaryCard } from './components/FinancialSummaryCard';

export type FinanceParams = {};

export const Finance = (_: FinanceParams) => {
  return (
    <AppRow>
      <FinancialSummaryCard amountType="Money In" amount={12345678} />
      <FinancialSummaryCard amountType="Money Out" amount={512345} />
      <FinancialSummaryCard amountType="Balance" amount={1232} />
    </AppRow>
  );
};
