import { Card } from '@/components/molecules/common';

export type AllergyCardProsp = {
  allergy: string;
};
export const AllergyCard = ({ allergy }: AllergyCardProsp) => {
  return <Card>{allergy}</Card>;
};
