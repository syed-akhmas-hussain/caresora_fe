import { AppButton, AppColumn, AppRow, AppText } from '@/components/atoms';
import { FilterHeader } from '@/navigation/navigators/components';
import { Colors, moderateScale, Sizes } from '@/theme';
import { StyleSheet } from 'react-native';
import { StaffHeaderProps } from './types';

export const StaffHeader = ({
  onDutyCount,
  total,
  onPress,
  ...filterProps
}: StaffHeaderProps) => {
  return (
    <FilterHeader {...filterProps} columnStyle={styles.column}>
      <AppRow justifyContent="space-between" rowStyle={styles.row}>
        <AppColumn gap={2} columnStyle={styles.titleContainer}>
          <AppText.SectionHeading>
            Staff Shifts & Attendance
          </AppText.SectionHeading>

          <AppText.Body style={styles.subtitle}>
            {`${onDutyCount} of ${total} staff currently on duty`}
          </AppText.Body>
        </AppColumn>

        <AppButton
          title="+ Add Staff"
          onPress={onPress}
          textStyle={styles.buttonText}
          style={styles.pill}
        />
      </AppRow>
    </FilterHeader>
  );
};

const styles = StyleSheet.create({
  titleContainer: {
    alignItems: 'flex-start',
  },
  subtitle: {
    color: Colors.text.secondary,
  },
  row: {
    width: '100%',
  },
  buttonText: {
    fontSize: moderateScale(Sizes.sm),
  },
  pill: {
    paddingHorizontal: moderateScale(Sizes.sm),
    paddingVertical: moderateScale(Sizes.xs),
    borderRadius: 999,
    borderWidth: 1,
    borderColor: Colors.border.strong,
    alignSelf: 'flex-end',
  },
  column: {
    borderRadius: moderateScale(Sizes.sm),
  },
});
