import { DynamicForm } from '@/components/molecules/form';
import { HandleLayoutProvider, ScrollProvider } from '@/hooks';
import { useLogCardEdit } from './useLogCardEdit';
import { LogCardFormValues, LogCardSchema } from '../../schema';
import { LogCardEditProps } from './types';

export const LogCardEdit = ({ logData, closeSheeet }: LogCardEditProps) => {
  const { defaultValues, fields } = useLogCardEdit(logData);
  const onSubmit = (data: LogCardFormValues) => {
    closeSheeet?.();
    console.log(data);
  };
  return (
    <ScrollProvider>
      <HandleLayoutProvider>
        <DynamicForm
          defaultValues={defaultValues}
          fields={fields}
          schema={LogCardSchema}
          onSubmit={onSubmit}
          clearBtn={{
            title: 'Clear',
          }}
        />
      </HandleLayoutProvider>
    </ScrollProvider>
  );
};
