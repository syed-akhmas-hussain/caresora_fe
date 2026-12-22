import { PatientData, Vital } from './types';

export const mock_data: PatientData = {
  patient: {
    id: 1,
    name: 'Tariq Mahmood',
    bloodGroup: 'O+',
    age: 74,
    disease: 'Post-stroke recovery & hypertension management',
  },
  allergies: ['Penicillin', 'Peanuts', 'Dust', 'Shellfish'],
  physician: [
    {
      id: 1,
      name: 'Dr. Sarah Ahmed',
      contact: {
        phoneNumber: '+923001234567',
        countryCode: 'PK',
        callingCode: '+92',
      },
    },
    {
      id: 2,
      name: 'Dr. Usman Ali',
      contact: {
        phoneNumber: '+923011234567',
        countryCode: 'PK',
        callingCode: '+92',
      },
    },
    {
      id: 3,
      name: 'Dr. Ayesha Malik',
      contact: {
        phoneNumber: '+923021234567',
        countryCode: 'PK',
        callingCode: '+92',
      },
    },
  ],

  emergencyContacts: [
    {
      id: 1,
      name: 'Fatima Ahmed',
      contact: {
        phoneNumber: '+923031234567',
        countryCode: 'PK',
        callingCode: '+92',
      },
      relation: 'Daughter',
    },
    {
      id: 2,
      name: 'Hassan Ahmed',
      contact: {
        phoneNumber: '+923041234567',
        countryCode: 'PK',
        callingCode: '+92',
      },
      relation: 'Son',
    },
    {
      id: 3,
      name: 'Khalid Ahmed',
      contact: {
        phoneNumber: '+923051234567',
        countryCode: 'PK',
        callingCode: '+92',
      },
      relation: 'Brother',
    },
  ],
};

export type PatientLog = {
  id: number;
} & Record<'author' | 'timestamp' | 'description', string> & {
    type: 'Vitals' | 'Medication';
    vitals?: Vital[];
  };

export const patientLogs: PatientLog[] = [
  {
    id: 1,
    type: 'Vitals',
    author: 'Nurse Nadia',
    timestamp: 'Today, 08:15 AM',
    vitals: [
      { label: 'Systolic', value: 128 },
      { label: 'Diastolic', value: 82 },
      { label: 'Temp', value: 98.4 },
      { label: 'SpO2', value: 97 },
      { label: 'Pulse', value: 74 },
    ],
    description:
      'Morning vitals stable. Patient ate full breakfast and took morning antihypertensive.',
  },
  {
    id: 2,
    type: 'Medication',
    author: 'Nurse Nadia',
    timestamp: 'Today, 08:45 AM',
    description:
      'Administered Amlodipine 5mg and Aspirin 75mg after breakfast.',
  },
  {
    id: 3,
    type: 'Medication',
    author: 'Nurse Sarah',
    timestamp: 'Yesterday, 09:30 PM',
    description:
      'Administered prescribed nighttime medication. Patient tolerated medication well.',
  },
  {
    id: 4,
    type: 'Vitals',
    author: 'Nurse Ayesha',
    timestamp: 'Today, 12:30 PM',
    vitals: [
      { label: 'Systolic', value: 135 },
      { label: 'Diastolic', value: 85 },
      { label: 'Temp', value: 99.1 },
      { label: 'SpO2', value: 96 },
      { label: 'Pulse', value: 82 },
    ],
    description:
      'Slightly elevated temperature observed. Patient resting comfortably.',
  },
  {
    id: 5,
    type: 'Medication',
    author: 'Nurse Nadia',
    timestamp: 'Today, 01:00 PM',
    description: 'Administered prescribed Vitamin D supplement after lunch.',
  },
  {
    id: 6,
    type: 'Vitals',
    author: 'Nurse Sarah',
    timestamp: 'Yesterday, 07:45 AM',
    vitals: [
      { label: 'Systolic', value: 122 },
      { label: 'Diastolic', value: 78 },
      { label: 'Temp', value: 98.2 },
      { label: 'SpO2', value: 98 },
      { label: 'Pulse', value: 70 },
    ],
    description:
      'Patient woke up feeling refreshed. All morning readings within normal range.',
  },
  {
    id: 7,
    type: 'Medication',
    author: 'Nurse Ayesha',
    timestamp: 'Today, 06:00 PM',
    description:
      'Administered Metformin 500mg with evening meal as prescribed.',
  },
  {
    id: 8,
    type: 'Vitals',
    author: 'Nurse Nadia',
    timestamp: 'Yesterday, 03:15 PM',
    vitals: [
      { label: 'Systolic', value: 130 },
      { label: 'Diastolic', value: 84 },
      { label: 'Temp', value: 98.6 },
      { label: 'SpO2', value: 97 },
      { label: 'Pulse', value: 76 },
    ],
    description:
      'Routine afternoon assessment completed. Patient comfortable and responsive.',
  },
  {
    id: 9,
    type: 'Medication',
    author: 'Nurse Sarah',
    timestamp: 'Today, 09:00 AM',
    description:
      'Administered prescribed calcium supplement following breakfast.',
  },
  {
    id: 10,
    type: 'Vitals',
    author: 'Nurse Ayesha',
    timestamp: 'Yesterday, 08:30 PM',
    vitals: [
      { label: 'Systolic', value: 140 },
      { label: 'Diastolic', value: 90 },
      { label: 'Temp', value: 98.9 },
      { label: 'SpO2', value: 96 },
      { label: 'Pulse', value: 88 },
    ],
    description:
      'Blood pressure slightly elevated. Rechecked after rest and recorded for monitoring.',
  },
  {
    id: 11,
    type: 'Medication',
    author: 'Nurse Nadia',
    timestamp: 'Yesterday, 02:00 PM',
    description:
      'Administered prescribed pain relief medication. Patient reported reduced discomfort.',
  },
  {
    id: 12,
    type: 'Vitals',
    author: 'Nurse Sarah',
    timestamp: 'Today, 04:15 PM',
    vitals: [
      { label: 'Systolic', value: 126 },
      { label: 'Diastolic', value: 80 },
      { label: 'Temp', value: 98.5 },
      { label: 'SpO2', value: 98 },
      { label: 'Pulse', value: 72 },
    ],
    description:
      'Afternoon vitals recorded. Patient had adequate fluid intake throughout the day.',
  },
  {
    id: 13,
    type: 'Medication',
    author: 'Nurse Ayesha',
    timestamp: 'Yesterday, 08:00 AM',
    description:
      'Administered morning antihypertensive medication before breakfast.',
  },
  {
    id: 14,
    type: 'Vitals',
    author: 'Nurse Nadia',
    timestamp: 'Today, 07:00 PM',
    vitals: [
      { label: 'Systolic', value: 124 },
      { label: 'Diastolic', value: 79 },
      { label: 'Temp', value: 98.3 },
      { label: 'SpO2', value: 97 },
      { label: 'Pulse', value: 75 },
    ],
    description: 'Evening assessment completed. No unusual symptoms reported.',
  },
  {
    id: 15,
    type: 'Medication',
    author: 'Nurse Sarah',
    timestamp: 'Yesterday, 01:15 PM',
    description:
      'Administered prescribed antibiotics after lunch. No adverse reaction observed.',
  },
  {
    id: 16,
    type: 'Vitals',
    author: 'Nurse Ayesha',
    timestamp: 'Yesterday, 11:00 AM',
    vitals: [
      { label: 'Systolic', value: 118 },
      { label: 'Diastolic', value: 76 },
      { label: 'Temp', value: 98.1 },
      { label: 'SpO2', value: 99 },
      { label: 'Pulse', value: 68 },
    ],
    description:
      'Patient alert and active. Vital signs recorded within expected range.',
  },
  {
    id: 17,
    type: 'Medication',
    author: 'Nurse Nadia',
    timestamp: 'Today, 10:30 AM',
    description: 'Administered prescribed iron supplement with water.',
  },
  {
    id: 18,
    type: 'Vitals',
    author: 'Nurse Sarah',
    timestamp: 'Today, 06:30 AM',
    vitals: [
      { label: 'Systolic', value: 132 },
      { label: 'Diastolic', value: 84 },
      { label: 'Temp', value: 98.7 },
      { label: 'SpO2', value: 96 },
      { label: 'Pulse', value: 80 },
    ],
    description:
      'Early morning vitals checked before breakfast. Patient reported mild fatigue.',
  },
  {
    id: 19,
    type: 'Medication',
    author: 'Nurse Ayesha',
    timestamp: 'Yesterday, 09:00 PM',
    description:
      'Administered nighttime medication according to the prescribed schedule.',
  },
  {
    id: 20,
    type: 'Vitals',
    author: 'Nurse Nadia',
    timestamp: 'Yesterday, 05:45 PM',
    vitals: [
      { label: 'Systolic', value: 125 },
      { label: 'Diastolic', value: 81 },
      { label: 'Temp', value: 98.4 },
      { label: 'SpO2', value: 98 },
      { label: 'Pulse', value: 73 },
    ],
    description:
      'Patient completed evening walk. No shortness of breath or dizziness reported.',
  },
  {
    id: 21,
    type: 'Medication',
    author: 'Nurse Sarah',
    timestamp: 'Today, 02:30 PM',
    description:
      'Administered prescribed medication after lunch. Patient showed good tolerance.',
  },
  {
    id: 22,
    type: 'Vitals',
    author: 'Nurse Ayesha',
    timestamp: 'Yesterday, 06:30 AM',
    vitals: [
      { label: 'Systolic', value: 136 },
      { label: 'Diastolic', value: 86 },
      { label: 'Temp', value: 99.0 },
      { label: 'SpO2', value: 95 },
      { label: 'Pulse', value: 84 },
    ],
    description:
      'Patient reported mild headache. Readings documented and nurse supervisor informed.',
  },
  {
    id: 23,
    type: 'Medication',
    author: 'Nurse Nadia',
    timestamp: 'Yesterday, 12:00 PM',
    description: 'Administered prescribed medication before lunch.',
  },
  {
    id: 24,
    type: 'Vitals',
    author: 'Nurse Sarah',
    timestamp: 'Today, 11:45 AM',
    vitals: [
      { label: 'Systolic', value: 120 },
      { label: 'Diastolic', value: 78 },
      { label: 'Temp', value: 98.2 },
      { label: 'SpO2', value: 99 },
      { label: 'Pulse', value: 69 },
    ],
    description:
      'Follow-up assessment completed. Patient comfortable and resting.',
  },
  {
    id: 25,
    type: 'Medication',
    author: 'Nurse Ayesha',
    timestamp: 'Today, 08:00 PM',
    description:
      'Administered scheduled evening medication. Patient prepared for bedtime.',
  },
];
