import { PatientLog } from '../mockData';
import { emergencyContacts, personContact } from '../types';

export type EmergencyEditSheetProps = {
  emergencyContact?: emergencyContacts;
  closeEditSheet?: () => void;
};

export type LogCardEditProps = {
  logData?: PatientLog;
  closeSheeet?: () => void | undefined;
};

export type PhysicianEditSheetProps = {
  physician?: personContact;
  closeEditSheet?: () => void;
};

export type AllergyEditSheetProps = {
  allergy?: string;
  closeEditSheet?: () => void;
};
