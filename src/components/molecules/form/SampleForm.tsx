import { z } from 'zod';
import { isValidNumber } from 'react-native-phone-entry';
import { Fields } from './types';
import { DynamicForm } from './DynamicForm';
export const testFormSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.email('Invalid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  bio: z.string().min(10, 'Bio must be at least 10 characters'),
  age: z.coerce.number().min(18, 'You must be at least 18'),
  otp: z.string().length(4, 'OTP must be 4 digits'),
  phone: z
    .object({
      phoneNumber: z.string(),
      countryCode: z.string(),
      callingCode: z.string(),
    })
    .refine(
      value => {
        return isValidNumber(value.phoneNumber, value.countryCode);
      },
      {
        message: 'Invalid phone number',
      },
    ),
  dateOfBirth: z
    .date()
    .optional()
    .refine(value => value !== null, {
      message: 'Date of birth is required',
    }),

  appointmentDateTime: z
    .date()
    .optional()
    .refine(value => value !== null, {
      message: 'Appointment date and time is required',
    }),

  appointmentTime: z
    .date()
    .optional()
    .refine(value => value !== null, {
      message: 'Appointment time is required',
    }),
});

export type TestFormValues = z.infer<typeof testFormSchema>;

export const LoginForm = () => {
  const defaultValues: TestFormValues = {
    name: '',
    email: '',
    password: '',
    bio: '',
    age: 0,
    otp: '',
    phone: {
      phoneNumber: '',
      callingCode: '',
      countryCode: '',
    },
    dateOfBirth: undefined,
    appointmentDateTime: undefined,
    appointmentTime: undefined,
  };
  const testFields: Fields<TestFormValues>[] = [
    {
      name: 'name',
      fieldType: 'TEXT',
    },
    {
      name: 'email',
      fieldType: 'EMAIL',
    },
    {
      name: 'password',
      fieldType: 'PASSWORD',
    },
    {
      name: 'bio',
      fieldType: 'MULTILINE',
    },
    {
      name: 'age',
      fieldType: 'NUMBER',
    },
    {
      name: 'otp',
      fieldType: 'OTP',
    },
    {
      name: 'phone',
      fieldType: 'PHONE',
    },
    {
      name: 'dateOfBirth',
      fieldType: 'DATE',
    },
    {
      name: 'appointmentDateTime',
      fieldType: 'DATE_TIME',
    },
    {
      name: 'appointmentTime',
      fieldType: 'TIME',
    },
  ];
  return (
    <DynamicForm
      schema={testFormSchema}
      defaultValues={defaultValues}
      fields={testFields}
      onSubmit={data => {
        console.log(data.email);
        console.log(data.password);
      }}
    />
  );
};
