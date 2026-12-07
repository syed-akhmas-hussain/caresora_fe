export type personContact = {
  name: string;
  contact: string;
};
export type emergencyContacts = personContact & {
  relation: string;
};
export type patientData = {
  name: string;
  bloodGroup: string;
  age: number;
  disease: string;
};
export type PatientMockData = {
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
export type LogCardProps = Record<
  'author' | 'timestamp' | 'description',
  string
> & {
  type: 'Vitals' | 'Medication';
  vitals?: Record<'label' | 'value', string>[];
};
