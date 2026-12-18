import z from 'zod';

export const InviteStaffSchema = z.object({
  email: z.email('Invalid Email address'),
});

export type InviteStaffFormValues = z.infer<typeof InviteStaffSchema>;
