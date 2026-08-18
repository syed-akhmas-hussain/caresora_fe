import { DefaultValues, FieldPath, FieldValues } from 'react-hook-form';
import z from 'zod';
import { FormPropsMap } from '.';
import { ControlledProps } from './FField';

export type FormSchema = z.ZodType<FieldValues, FieldValues>;

export type FormConfig<
  TFieldValues extends FieldValues,
  TOutput extends FieldValues,
> = {
  schema: z.ZodType<TOutput, TFieldValues>;
  fields: Fields<TFieldValues>[];
  defaultValues: DefaultValues<TFieldValues>;
  onSubmit: (data: TOutput) => void;
  onError?: () => void;
};

export type Fields<T extends FieldValues> = {
  [K in keyof FormPropsMap]: {
    name: FieldPath<T>;
    fieldType: K;
  } & Omit<FormPropsMap[K], ControlledProps>;
}[keyof FormPropsMap];
