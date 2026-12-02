import { FinanceLogCardProps, FinancialSummaryCardProps } from './types';

export const financeLogs: FinanceLogCardProps[] = [
  {
    logType: 'Family Contribution',
    logDetails: 'Monthly Home Care Fund',
    date: 'Nov 2',
    amount: 120000,
  },
  {
    logType: 'medical Supplies',
    logDetails: 'Blood Pressure Monitor',
    date: 'Nov 3',
    amount: -8500,
  },
  {
    logType: 'Groceries',
    logDetails: 'Monthly Grocery Shopping',
    date: 'Nov 4',
    amount: -12500,
  },
  {
    logType: 'Staff Salary',
    logDetails: 'Monthly Nurse Salary',
    date: 'Nov 5',
    amount: -45000,
  },
  {
    logType: 'Misc',
    logDetails: 'Electricity Bill',
    date: 'Nov 6',
    amount: -6200,
  },
  {
    logType: 'Family Contribution',
    logDetails: 'Additional Family Support',
    date: 'Nov 7',
    amount: 25000,
  },
  {
    logType: 'medical Supplies',
    logDetails: 'Disposable Gloves and Masks',
    date: 'Nov 8',
    amount: -3200,
  },
  {
    logType: 'Groceries',
    logDetails: 'Fresh Fruits and Vegetables',
    date: 'Nov 9',
    amount: -4800,
  },
  {
    logType: 'Misc',
    logDetails: 'Water Tank Cleaning',
    date: 'Nov 10',
    amount: -2500,
  },
  {
    logType: 'Staff Salary',
    logDetails: 'Attendant Salary',
    date: 'Nov 11',
    amount: -28000,
  },
  {
    logType: 'medical Supplies',
    logDetails: 'Medical Gauze and Bandages',
    date: 'Nov 12',
    amount: -1800,
  },
  {
    logType: 'Family Contribution',
    logDetails: 'Monthly Home Care Fund',
    date: 'Nov 13',
    amount: 50000,
  },
  {
    logType: 'Groceries',
    logDetails: 'Rice, Flour and Cooking Oil',
    date: 'Nov 14',
    amount: -7200,
  },
  {
    logType: 'Misc',
    logDetails: 'Internet Subscription',
    date: 'Nov 15',
    amount: -3000,
  },
  {
    logType: 'Staff Salary',
    logDetails: 'Part-time Physiotherapist',
    date: 'Nov 16',
    amount: -12000,
  },
  {
    logType: 'medical Supplies',
    logDetails: 'Digital Thermometer',
    date: 'Nov 17',
    amount: -2200,
  },
  {
    logType: 'Groceries',
    logDetails: 'Weekly Grocery Shopping',
    date: 'Nov 18',
    amount: -6500,
  },
  {
    logType: 'Misc',
    logDetails: 'Kitchen Equipment Repair',
    date: 'Nov 19',
    amount: -4500,
  },
  {
    logType: 'Family Contribution',
    logDetails: 'Contribution from Family Member',
    date: 'Nov 20',
    amount: 35000,
  },
  {
    logType: 'medical Supplies',
    logDetails: 'Antiseptic Solution and Cotton',
    date: 'Nov 21',
    amount: -1600,
  },
  {
    logType: 'Staff Salary',
    logDetails: 'Monthly Cook Salary',
    date: 'Nov 22',
    amount: -22000,
  },
  {
    logType: 'Groceries',
    logDetails: 'Milk and Dairy Products',
    date: 'Nov 23',
    amount: -3800,
  },
  {
    logType: 'Misc',
    logDetails: 'Transportation Expenses',
    date: 'Nov 24',
    amount: -1800,
  },
  {
    logType: 'medical Supplies',
    logDetails: 'Disposable Syringes',
    date: 'Nov 25',
    amount: -1200,
  },
  {
    logType: 'Family Contribution',
    logDetails: 'Emergency Medical Support',
    date: 'Nov 26',
    amount: 15000,
  },
  {
    logType: 'Groceries',
    logDetails: 'Meat and Poultry',
    date: 'Nov 27',
    amount: -5500,
  },
  {
    logType: 'Staff Salary',
    logDetails: 'Overtime Payment',
    date: 'Nov 28',
    amount: -5000,
  },
  {
    logType: 'Misc',
    logDetails: 'Household Cleaning Supplies',
    date: 'Nov 29',
    amount: -2800,
  },
  {
    logType: 'medical Supplies',
    logDetails: 'Patient Care Essentials',
    date: 'Nov 30',
    amount: -4200,
  },
  {
    logType: 'Family Contribution',
    logDetails: 'Monthly Home Care Fund',
    date: 'Dec 1',
    amount: 40000,
  },
];

export const summary_Mock: FinancialSummaryCardProps[] = [
  {
    amountType: 'Money In',
    amount: 12345678,
  },
  {
    amountType: 'Money Out',
    amount: 512345,
  },
  {
    amountType: 'Balance',
    amount: 1232,
  },
] as const;
