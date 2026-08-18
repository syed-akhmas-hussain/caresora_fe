import {
  Controller,
  FieldValues,
  UseControllerProps,
  useFormContext,
} from 'react-hook-form';
import { FORM, FormPropsMap } from '.';
import { JSXElementConstructor } from 'react';
import { formatFieldLabel } from '@/utils';
type AnyComponent = JSXElementConstructor<any>;

export type ControlledProps =
  | 'value'
  | 'onChange'
  | 'onBlur'
  | 'error'
  | 'type';

export type DynamicFieldProps<T extends FieldValues> = Pick<
  UseControllerProps<T>,
  'name'
> &
  {
    [K in keyof FormPropsMap]: {
      fieldType: K;
    } & Omit<FormPropsMap[K], ControlledProps>;
  }[keyof FormPropsMap];

export const FField = <TFielsValues extends FieldValues>({
  name,
  fieldType,
  ...rest
}: DynamicFieldProps<TFielsValues>) => {
  const Component = FORM[fieldType] as AnyComponent;
  const { control } = useFormContext<TFielsValues>();

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => (
        <Component
          {...rest}
          label={rest?.label ?? formatFieldLabel(name)}
          value={field.value}
          onChange={field.onChange}
          onBlur={field.onBlur}
          error={fieldState.error?.message}
        />
      )}
    />
  );
};
