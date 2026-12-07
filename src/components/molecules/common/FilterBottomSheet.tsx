import { DefaultValues, FieldValues } from 'react-hook-form';
import z from 'zod';
import { DynamicForm, Fields } from '../form';
import { HandleLayoutProvider, ScrollProvider } from '@/hooks';

type FilterBottomSheetProps<
  TFieldValues extends FieldValues,
  TOutput extends FieldValues = TFieldValues,
> = {
  schema: z.ZodType<TOutput, TFieldValues>;
  defaultValues: DefaultValues<TFieldValues>;
  fields: Fields<TFieldValues>[];
  onSubmit: (data: TOutput) => void;
};

export const FilterBottomSheet = <T extends FieldValues>({
  schema,
  defaultValues,
  fields,
  onSubmit,
}: FilterBottomSheetProps<T>) => {
  return (
    <ScrollProvider>
      <HandleLayoutProvider>
        <DynamicForm
          schema={schema}
          defaultValues={defaultValues}
          fields={fields}
          onSubmit={onSubmit}
          submitBtn={{ title: 'Apply Filters' }}
          clearBtn={{ title: 'Reset Filters' }}
        />
      </HandleLayoutProvider>
    </ScrollProvider>
  );
};
