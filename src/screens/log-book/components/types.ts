import { IconName } from '@/assets/Icons/svg';
import { AppIconButtonProps, AppPressableProps } from '@/components/atoms';
import { ReactNode } from 'react';
import { PatientLog } from './mockData';

export type personContact = {
  id: number;
  name: string;
  contact: {
    phoneNumber: string;
    countryCode: string;
    callingCode: string;
  };
};
export type emergencyContacts = personContact & {
  relation: string;
};
export type patientData = {
  id: string | number;
  name: string;
  bloodGroup: string;
  age: number;
  disease: string;
};
export type PatientData = {
  patient: patientData;
  allergies: string[];
  physician: personContact[];
  emergencyContacts: emergencyContacts[];
};
export type PropertyMappedCardType = {
  name: string;
  properties: string[] | personContact[] | emergencyContacts[];
  fullWidth?: boolean;
};

export enum VITAL_LABELS {
  SYSTOLIC = 'Systolic',
  DIASTOLIC = 'Diastolic',
  TEMP = 'Temp',
  SPO2 = 'SpO2',
  PULSE = 'Pulse',
}

export type VitalLabel = `${VITAL_LABELS}`;

export type Vital = {
  label: VitalLabel;
  value: number;
};
export type LogCardProps = {
  item: PatientLog;
  onPress: (item: PatientLog) => void;
};

export type PatientCardProps = {
  onPress: () => void;
};

export type PatientDetailCardProps = {
  btnConfig?: AppIconButtonProps;
  itemName: string;
  itemDescriptiveChild?: ReactNode;
  rightIcon?: IconName;
  leftIcon?: IconName;
  onPressOfRightIcon?: AppPressableProps['onPress'];
};
