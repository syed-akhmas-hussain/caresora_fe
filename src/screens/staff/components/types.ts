import { AppPressableProps } from '@/components/atoms';
import { FiltersProps } from '@/components/molecules/common';

export type StaffCardProps = {
  name: string;
  shift: 'Day' | 'Evening' | 'Night';
  personType: 'Nurse' | 'Attendant' | 'Caregiver';
  shiftTime: string;
  status: {
    isClockedIn: boolean;
    attendanceTime: string;
  };
};

export type StaffHeaderProps = {
  onDutyCount: number;
  total: number;
  onPress: AppPressableProps['onPress'];
} & FiltersProps;
