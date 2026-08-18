import { FieldValues, FormProvider, useForm } from 'react-hook-form';
import { FormConfig } from './types';
import { zodResolver } from '@hookform/resolvers/zod';
import { FField } from './FField';
import { AppButton } from '@/components/atoms';

export const DynamicForm = <
  TFieldValues extends FieldValues,
  TOutput extends FieldValues,
>({
  schema,
  fields,
  defaultValues,
  onSubmit,
  onError,
}: FormConfig<TFieldValues, TOutput>) => {
  const methods = useForm<TFieldValues, any, TOutput>({
    resolver: zodResolver(schema),
    defaultValues,
  });

  return (
    <FormProvider {...methods}>
      {fields.map(field => (
        <FField<TFieldValues> key={field.name} {...field} />
      ))}
      <AppButton
        title="Proceed"
        onPress={methods.handleSubmit(onSubmit, onError)}
      />
    </FormProvider>
  );
};
