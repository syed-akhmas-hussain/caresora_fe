import { PatientLog } from '../mockData';
import { DynamicForm } from '@/components/molecules/form';
import { HandleLayoutProvider, ScrollProvider } from '@/hooks';
import { useLogCardEdit } from './useLogCardEdit';
import { LogCardFormValues, LogCardSchema } from '../../schema';

export type LogCardEditProps = {
  logData: PatientLog | null;
};

export const LogCardEdit = ({ logData }: LogCardEditProps) => {
  const { defaultValues, fields } = useLogCardEdit(logData);
  return (
    <ScrollProvider>
      <HandleLayoutProvider>
        <DynamicForm
          defaultValues={defaultValues}
          fields={fields}
          schema={LogCardSchema}
          onSubmit={(data: LogCardFormValues) => console.log(data)}
          submitBtn={{
            title: 'Submit',
          }}
          clearBtn={{
            title: 'Clear',
          }}
        />
      </HandleLayoutProvider>
    </ScrollProvider>
  );
};
