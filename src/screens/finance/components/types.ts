import { AppPressableProps } from '@/components/atoms';
import { ViewProps } from 'react-native';

export type FinancialSummaryCardProps = {
  amountType: 'Money In' | 'Money Out' | 'Balance';
  amount: number;
};

export type FinanceLog = {
  logType:
    | 'Family Contribution'
    | 'medical Supplies'
    | 'Groceries'
    | 'Misc'
    | 'Staff Salary';
  logDetails?: string;
  date: Date;
  amount: number;
};
export type FinanceLogCardProps = FinanceLog & {
  onPress?: AppPressableProps['onPress'];
};

export type FinanceHeaderProp = {
  onLayout: ViewProps['onLayout'];
};

export type ExpenseBreakDownCardProps = {
  label: 'Staff Salary' | 'Medical' | 'Groceries' | 'Misc';
  value: number;
};

export const mock_data: ExpenseBreakDownCardProps[] = [
  {
    label: 'Staff Salary',
    value: 45000,
  },
  {
    label: 'Medical',
    value: 14500,
  },
  {
    label: 'Groceries',
    value: 8200,
  },
  {
    label: 'Misc',
    value: 5000,
  },
] as const;
