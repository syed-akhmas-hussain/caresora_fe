import { Card } from '@/components/molecules/common';
import { emergencyContacts } from './types';

export type EmergencyContactProps = {
  contact: emergencyContacts;
};
export const EmergencyContactCard = ({ contact }: EmergencyContactProps) => {
  return <Card>{contact?.name + ' ' + contact?.contact}</Card>;
};
