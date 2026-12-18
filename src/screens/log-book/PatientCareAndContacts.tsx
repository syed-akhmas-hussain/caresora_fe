import { PATIENT_CARE } from './usePatientProfile';
import { mock_data } from './components';
import { Allergy } from './components/Allergy';
import { EmergencyContact } from './components/EmergencyContact';
import { PhysicianCard } from './components/PhysicianCard';
import { PatientCareAndContactsProps } from './types';

export const PatientCareAndContacts = ({
  route: {
    params: { type, id: _ },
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
