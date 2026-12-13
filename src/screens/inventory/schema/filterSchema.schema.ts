import { logBookFilterSchema } from '@/screens/log-book/schema';
import z from 'zod';

export const FilterSchema = logBookFilterSchema;

export type InventoryFilterSchemaForm = z.infer<typeof FilterSchema>;
