import { AppButton, AppColumn, AppRow, AppText } from '@/components/atoms';
import { Colors } from '@/theme';
import { StyleSheet } from 'react-native';

export type StaffHeaderProps = {
  onDutyCount: number;
  total: number;
};

export const StaffHeader = ({ onDutyCount, total }: StaffHeaderProps) => {
  return (
    <AppRow justifyContent="space-between">
      <AppColumn gap={2} columnStyle={styles.titleContainer}>
        <AppText.LargeHeading>Staff Shifts & Attendance</AppText.LargeHeading>

        <AppText.Body style={styles.subtitle}>
          {`${onDutyCount} of ${total} staff currently on duty`}
        </AppText.Body>
      </AppColumn>

      <AppButton title="+ Add Staff" />
    </AppRow>
  );
};

const styles = StyleSheet.create({
  titleContainer: {
    alignItems: 'flex-start',
  },
  subtitle: {
    color: Colors.text.secondary,
  },
});
