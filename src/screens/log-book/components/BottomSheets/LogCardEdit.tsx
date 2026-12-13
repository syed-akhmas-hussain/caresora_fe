import { PatientLog } from '../mockData';
import { DynamicForm } from '@/components/molecules/form';
import { HandleLayoutProvider, ScrollProvider } from '@/hooks';
import { useLogCardEdit } from './useLogCardEdit';
import { LogCardFormValues, LogCardSchema } from '../../schema';

export type LogCardEditProps = {
  logData: PatientLog | null;
  closeSheeet?: () => void | undefined;
};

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
