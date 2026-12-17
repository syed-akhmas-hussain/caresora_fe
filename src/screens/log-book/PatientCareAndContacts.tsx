import {
  LOG_BOOK_STACK_SCREENS,
  LogBookStackParamList,
} from '@/navigation/navigators';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import z from 'zod';
import { PATIENT_CARE } from './usePatientProfile';
import { mock_data } from './components';
import { Allergy } from './components/Allergy';
import { EmergencyContact } from './components/EmergencyContact';
import { PhysicianCard } from './components/PhysicianCard';

export type PatientCareProps<T> = {
  data: T[];
};

export type PatientCareAndContactsProps = NativeStackScreenProps<
  LogBookStackParamList,
  LOG_BOOK_STACK_SCREENS.PATIENT_CONTACTS_ANDCARE
>;

export const PatientCareSchema = z.object({
  name: z
    .string()
    .optional()
    .refine(
      val => val?.length && val?.length >= 2,
      'Name must be at least of two characters',
    ),
  contact: z.object({
    phoneNumber: z
      .string()
      .optional()
      .refine(val => val?.length && val?.length === 11, 'Invalid phone number'),
    countryCode: z.string().optional(),
    callingCode: z.string().optional(),
  }),
  relation: z
    .string()
    .optional()
    .refine(
      val => val?.length && val?.length >= 2,
      'Raltionship must be at least of two characters',
    ),
  allergy: z.string().optional(),
});

export type PatientCareFormValues = z.infer<typeof PatientCareSchema>;

export const PatientCareAndContacts = ({
  route: {
    params: { type, id },
  },
}: PatientCareAndContactsProps) => {
  //later pass id and fetch data from server
  console.log('From PatientCare', { type });
  switch (type) {
    case PATIENT_CARE.ALLERGY:
      return <Allergy data={mock_data.allergies} />;

    case PATIENT_CARE.PHYSICIAN:
      return <PhysicianCard data={mock_data.physician} />;

    case PATIENT_CARE.EMERGENCY_CONTACT:
      return <EmergencyContact data={mock_data.emergencyContacts} />;

    default:
      return null;
  }
};
