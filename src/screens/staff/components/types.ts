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
