import {
  LOG_BOOK_STACK_SCREENS,
  LogBookStackParamList,
} from '@/navigation/navigators';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

export type LogBookProps = NativeStackScreenProps<
  LogBookStackParamList,
  LOG_BOOK_STACK_SCREENS.LOG_BOOK
>;

export type PatientCareProps<T> = {
  data: T[];
};

export type PatientCareAndContactsProps = NativeStackScreenProps<
  LogBookStackParamList,
  LOG_BOOK_STACK_SCREENS.PATIENT_CONTACTS_ANDCARE
>;

export type PatientProfileProps = NativeStackScreenProps<
  LogBookStackParamList,
  LOG_BOOK_STACK_SCREENS.PATIENT_PROFILE
>;
