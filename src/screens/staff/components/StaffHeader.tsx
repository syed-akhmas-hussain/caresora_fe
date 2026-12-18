import { AppButton, AppColumn, AppRow, AppText } from '@/components/atoms';
import { FilterHeader } from '@/navigation/navigators/components';
import { Colors } from '@/theme';
import { StyleSheet } from 'react-native';
import { StaffHeaderProps } from './types';

export const StaffHeader = ({
  onDutyCount,
  total,
  onPress,
  ...filterProps
}: StaffHeaderProps) => {
  return (
    <FilterHeader {...filterProps}>
      <AppRow justifyContent="space-between" rowStyle={styles.row}>
        <AppColumn gap={2} columnStyle={styles.titleContainer}>
          <AppText.SectionHeading>
            Staff Shifts & Attendance
          </AppText.SectionHeading>

          <AppText.Body style={styles.subtitle}>
            {`${onDutyCount} of ${total} staff currently on duty`}
          </AppText.Body>
        </AppColumn>

        <AppButton title="+ Add Staff" onPress={onPress} />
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
  row: { width: '100%' },
});
