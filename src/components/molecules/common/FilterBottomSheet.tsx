import { FieldValues } from 'react-hook-form';
import { DynamicForm } from '../form';
import { HandleLayoutProvider, ScrollProvider } from '@/hooks';
import { FilterBottomSheetProps } from './types';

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
          clearBtn={{ title: 'Clear' }}
        />
      </HandleLayoutProvider>
    </ScrollProvider>
  );
};
