import { AppColumn, AppRow, AppText } from '@/components/atoms';
import { Colors, moderateScale, Sizes } from '@/theme';
import { DonutChart } from '@ashaik92/rn-donut-chart';
import { Easing, StyleSheet } from 'react-native';
import { FilledCircleIcon } from './FilledCircleIcon';
import { ExpenseBreakDownCardProps, mock_data } from './types';

const strokeMap: Record<ExpenseBreakDownCardProps['label'], string> = {
  'Staff Salary': Colors.chart[0],
  Medical: Colors.chart[1],
  Groceries: Colors.chart[2],
  Misc: Colors.chart[3],
};
export const ExpenseBreakDownCard = () => {
  return (
    <AppColumn columnStyle={styles.container}>
      <AppText.Title
        style={[styles.secondaryTextColor, styles.headingContainer]}
      >
        WHERE MONEY WAS SPENT
      </AppText.Title>
      <AppRow
        rowStyle={[styles.fullWidth, styles.chartContainer]}
        justifyContent="space-between"
      >
        <DonutChart
          delay={0}
          style={styles.donutChart}
          duration={1500}
          strokeWidth={moderateScale(Sizes.md)}
          strokeLinecap="round"
          gap={moderateScale(Sizes.lg)}
          data={mock_data.map(i => ({ ...i, stroke: strokeMap[i.label] }))}
          easing={Easing.out(Easing.exp)}
        />
        <AppColumn columnStyle={styles.breakDownContainer}>
          {mock_data.map(item => (
            <AppRow
              key={item.label}
              rowStyle={styles.fullWidth}
              justifyContent="space-between"
            >
              <AppRow rowStyle={styles.breakDownLabelGap}>
                <FilledCircleIcon fill={strokeMap[item.label]} />
                <AppText.Body style={styles.secondaryTextColor}>
                  {item.label}
                </AppText.Body>
              </AppRow>
              <AppText.Body style={styles.amountText}>
                {item.value}
              </AppText.Body>
            </AppRow>
          ))}
        </AppColumn>
      </AppRow>
    </AppColumn>
  );
};

const styles = StyleSheet.create({
  fullWidth: {
    width: '100%',
  },
  container: {
    borderRadius: moderateScale(Sizes.md),
    padding: moderateScale(Sizes.sm),
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border.default,
  },
  headingContainer: {
    alignSelf: 'flex-start',
  },
  secondaryTextColor: {
    color: Colors.text.secondary,
  },
  amountText: {
    color: Colors.text.primary,
    fontWeight: 'bold',
  },
  breakDownContainer: {
    flex: 1,
  },
  donutChart: {
    alignSelf: 'flex-start',
    width: moderateScale(120),
    height: moderateScale(120),
  },
  chartContainer: {
    gap: moderateScale(Sizes.lg),
    alignItems: 'center',
  },
  breakDownLabelGap: {
    gap: moderateScale(Sizes.xs),
  },
});
{
  /*  */
}
