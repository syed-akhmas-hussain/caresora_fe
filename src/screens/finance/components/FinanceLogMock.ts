import { FinanceLog, FinancialSummaryCardProps } from './types';

export const financeLogs: FinanceLog[] = [
  {
    logType: 'Family Contribution',
    logDetails: 'Monthly Home Care Fund',
    date: new Date(2026, 10, 2),
    amount: 120000,
  },
  {
    logType: 'medical Supplies',
    logDetails: 'Blood Pressure Monitor',
    date: new Date(2026, 10, 3),
    amount: -8500,
  },
  {
    logType: 'Groceries',
    logDetails: 'Monthly Grocery Shopping',
    date: new Date(2026, 10, 4),
    amount: -12500,
  },
  {
    logType: 'Staff Salary',
    logDetails: 'Monthly Nurse Salary',
    date: new Date(2026, 10, 5),
    amount: -45000,
  },
  {
    logType: 'Misc',
    logDetails: 'Electricity Bill',
    date: new Date(2026, 10, 6),
    amount: -6200,
  },
  {
    logType: 'Family Contribution',
    logDetails: 'Additional Family Support',
    date: new Date(2026, 10, 7),
    amount: 25000,
  },
  {
    logType: 'medical Supplies',
    logDetails: 'Disposable Gloves and Masks',
    date: new Date(2026, 10, 8),
    amount: -3200,
  },
  {
    logType: 'Groceries',
    logDetails: 'Fresh Fruits and Vegetables',
    date: new Date(2026, 10, 9),
    amount: -4800,
  },
  {
    logType: 'Misc',
    logDetails: 'Water Tank Cleaning',
    date: new Date(2026, 10, 10),
    amount: -2500,
  },
  {
    logType: 'Staff Salary',
    logDetails: 'Attendant Salary',
    date: new Date(2026, 10, 11),
    amount: -28000,
  },
  {
    logType: 'medical Supplies',
    logDetails: 'Medical Gauze and Bandages',
    date: new Date(2026, 10, 12),
    amount: -1800,
  },
  {
    logType: 'Family Contribution',
    logDetails: 'Monthly Home Care Fund',
    date: new Date(2026, 10, 13),
    amount: 50000,
  },
  {
    logType: 'Groceries',
    logDetails: 'Rice, Flour and Cooking Oil',
    date: new Date(2026, 10, 14),
    amount: -7200,
  },
  {
    logType: 'Misc',
    logDetails: 'Internet Subscription',
    date: new Date(2026, 10, 15),
    amount: -3000,
  },
  {
    logType: 'Staff Salary',
    logDetails: 'Part-time Physiotherapist',
    date: new Date(2026, 10, 16),
    amount: -12000,
  },
  {
    logType: 'medical Supplies',
    logDetails: 'Digital Thermometer',
    date: new Date(2026, 10, 17),
    amount: -2200,
  },
  {
    logType: 'Groceries',
    logDetails: 'Weekly Grocery Shopping',
    date: new Date(2026, 10, 18),
    amount: -6500,
  },
  {
    logType: 'Misc',
    logDetails: 'Kitchen Equipment Repair',
    date: new Date(2026, 10, 19),
    amount: -4500,
  },
  {
    logType: 'Family Contribution',
    logDetails: 'Contribution from Family Member',
    date: new Date(2026, 10, 20),
    amount: 35000,
  },
  {
    logType: 'medical Supplies',
    logDetails: 'Antiseptic Solution and Cotton',
    date: new Date(2026, 10, 21),
    amount: -1600,
  },
  {
    logType: 'Staff Salary',
    logDetails: 'Monthly Cook Salary',
    date: new Date(2026, 10, 22),
    amount: -22000,
  },
  {
    logType: 'Groceries',
    logDetails: 'Milk and Dairy Products',
    date: new Date(2026, 10, 23),
    amount: -3800,
  },
  {
    logType: 'Misc',
    logDetails: 'Transportation Expenses',
    date: new Date(2026, 10, 24),
    amount: -1800,
  },
  {
    logType: 'medical Supplies',
    logDetails: 'Disposable Syringes',
    date: new Date(2026, 10, 25),
    amount: -1200,
  },
  {
    logType: 'Family Contribution',
    logDetails: 'Emergency Medical Support',
    date: new Date(2026, 10, 26),
    amount: 15000,
  },
  {
    logType: 'Groceries',
    logDetails: 'Meat and Poultry',
    date: new Date(2026, 10, 27),
    amount: -5500,
  },
  {
    logType: 'Staff Salary',
    logDetails: 'Overtime Payment',
    date: new Date(2026, 10, 28),
    amount: -5000,
  },
  {
    logType: 'Misc',
    logDetails: 'Household Cleaning Supplies',
    date: new Date(2026, 10, 29),
    amount: -2800,
  },
  {
    logType: 'medical Supplies',
    logDetails: 'Patient Care Essentials',
    date: new Date(2026, 10, 30),
    amount: -4200,
  },
  {
    logType: 'Family Contribution',
    logDetails: 'Monthly Home Care Fund',
    date: new Date(2026, 11, 1),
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
