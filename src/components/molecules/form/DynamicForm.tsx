import {
  FieldErrors,
  FieldValues,
  FormProvider,
  useForm,
} from 'react-hook-form';
import { FormConfig } from './types';
import { zodResolver } from '@hookform/resolvers/zod';
import { FField } from './FField';
import { AppButton, AppRow } from '@/components/atoms';
import { StyleSheet } from 'react-native';
import { onErrorGeneral } from '@/utils/utils';
import { useHandleLayout } from '@/hooks/useHandleLayout';
import { useScroll } from '@/hooks/useScroll';
import { useEffect, useMemo } from 'react';

export const DynamicForm = <
  TFieldValues extends FieldValues,
  TOutput extends FieldValues,
>({
  schema,
  fields,
  defaultValues,
  onSubmit,
  onError,
  submitBtn,
  clearBtn,
}: FormConfig<TFieldValues, TOutput>) => {
  const { scrollRef } = useScroll();
  const { fieldPositions } = useHandleLayout();
  const methods = useForm<TFieldValues, any, TOutput>({
    resolver: zodResolver(schema),
    defaultValues,
    mode: 'onChange',
  });
  const title = submitBtn?.title ?? 'Submit';
  useEffect(() => {
    methods.reset(defaultValues);
  }, [defaultValues, methods]);

  console.log('DEF val', defaultValues);
  const values = methods.watch();

  const resolvedFields = useMemo(
    () =>
      typeof fields === 'function' ? fields(values as TFieldValues) : fields,
    [fields, values],
  );

  const onValid = (data: TOutput) => {
    onSubmit(data);
    methods.reset(defaultValues);
  };

  const onInvalid = (errors: FieldErrors<TFieldValues>) => {
    onErrorGeneral(errors, fieldPositions, scrollRef);
    onError?.(errors);
  };

  const onPressOfSubmit = methods.handleSubmit(onValid, onInvalid);

  const onPressOfClear = () => methods.reset();

  const SubmitBtn = (
    <AppButton
      title={title}
      {...submitBtn}
      onPress={() => onPressOfSubmit()}
      containerStyle={clearBtn ? styles.commonBtnStyles : undefined}
    />
  );
  return (
    <FormProvider {...methods}>
      {resolvedFields.map((field, index) => {
        if ('layout' in field) {
          return (
            <AppRow key={index} rowStyle={styles.rowStyle}>
              {field.fields.map(child => (
                <FField<TFieldValues>
                  key={child.name}
                  {...child}
                  contentContainerStyle={styles.contentContainerStyle}
                />
              ))}
            </AppRow>
          );
        }

        return <FField<TFieldValues> key={field.name} {...field} />;
      })}

      {title && !clearBtn ? (
        <>{SubmitBtn}</>
      ) : (
        <AppRow>
          <AppButton
            {...clearBtn}
            title={clearBtn?.title!}
            variant="secondary"
            containerStyle={styles.commonBtnStyles}
            onPress={onPressOfClear}
          />
          <>{SubmitBtn}</>
        </AppRow>
      )}
    </FormProvider>
  );
};
const styles = StyleSheet.create({
  contentContainerStyle: {
    flex: 1,
  },
  rowStyle: {
    alignItems: 'flex-start',
  },
  commonBtnStyles: {
    flex: 1,
  },
});
