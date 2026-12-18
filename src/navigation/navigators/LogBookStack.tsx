import { StackAppHeader } from '@/components/layout';
import { LogBook } from '@/screens/log-book';
import { patientData } from '@/screens/log-book/components';
import { PatientCareAndContacts } from '@/screens/log-book/PatientCareAndContacts';
import { PatientProfile } from '@/screens/log-book/PatientProfile';
import { PATIENT_CARE } from '@/screens/log-book/usePatientProfile';
import { Colors } from '@/theme';
import {
  createNativeStackNavigator,
  NativeStackNavigationOptions,
} from '@react-navigation/native-stack';
export enum LOG_BOOK_STACK_SCREENS {
  LOG_BOOK = 'LogBook',
  PATIENT_PROFILE = 'PatientProfile',
  PATIENT_CONTACTS_ANDCARE = 'PatientContactsAndCare',
}

export type LogBookStackParamList = {
  [LOG_BOOK_STACK_SCREENS.LOG_BOOK]: undefined;
  [LOG_BOOK_STACK_SCREENS.PATIENT_PROFILE]: patientData;
  [LOG_BOOK_STACK_SCREENS.PATIENT_CONTACTS_ANDCARE]: {
    id: number | string;
    type: PATIENT_CARE;
  };
};

const LogBookStackNavigator =
  createNativeStackNavigator<LogBookStackParamList>();

export const LogBookStack = () => {
  const screenOptions: NativeStackNavigationOptions = {
    // headerShown: false,
    header: props => <StackAppHeader {...props} />,
    animation: 'slide_from_right',
    contentStyle: {
      backgroundColor: Colors.background,
    },
  };
  return (
    <LogBookStackNavigator.Navigator
      initialRouteName={LOG_BOOK_STACK_SCREENS.LOG_BOOK}
      screenOptions={screenOptions}
    >
      <LogBookStackNavigator.Screen
        name={LOG_BOOK_STACK_SCREENS.LOG_BOOK}
        component={LogBook}
      />
      <LogBookStackNavigator.Screen
        name={LOG_BOOK_STACK_SCREENS.PATIENT_PROFILE}
        component={PatientProfile}
      />
      <LogBookStackNavigator.Screen
        name={LOG_BOOK_STACK_SCREENS.PATIENT_CONTACTS_ANDCARE}
        component={PatientCareAndContacts}
      />
    </LogBookStackNavigator.Navigator>
  );
};
