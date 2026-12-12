import { LogBook } from '@/screens/log-book';
import { PatientData } from '@/screens/log-book/components';
import { PatientProfile } from '@/screens/log-book/PatientProfile';
import {
  createNativeStackNavigator,
  NativeStackNavigationOptions,
} from '@react-navigation/native-stack';
export enum LOG_BOOK_STACK_SCREENS {
  LOG_BOOK = 'LogBook',
  PATIENT_PROFILE = 'PatientProfile',
}

export type LogBookStackParamList = {
  [LOG_BOOK_STACK_SCREENS.LOG_BOOK]: undefined;
  [LOG_BOOK_STACK_SCREENS.PATIENT_PROFILE]: PatientData;
};

const LogBookStackNavigator =
  createNativeStackNavigator<LogBookStackParamList>();

export const LogBookStack = () => {
  const screenOptions: NativeStackNavigationOptions = {
    // headerShown: false,
    animation: 'slide_from_right',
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
    </LogBookStackNavigator.Navigator>
  );
};
