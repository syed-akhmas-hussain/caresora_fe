import { Upload } from 'lucide-react-native';
import { moderateScale, Sizes } from '@/theme';
import { filterFilesAndErrors, onUploadPress, validateFile } from '@/utils';
import { AFileInputProps } from './types';
import { AppImage, AppPressable, AppRow } from '@/components/atoms';
import { FeildWrapper } from '../components';
import { Media } from '@/types';
import { StyleSheet } from 'react-native';
import { useField } from '@/hooks';
import { useFormContext } from 'react-hook-form';
import { useMemo } from 'react';

export const AFileInput = ({
  value,
  label = 'File Input',
  helperText,
  required,
  fieldContainerRef,
  fileConfig = {},
}: AFileInputProps) => {
  const { name } = useField();
  const {
    formState: { errors: formErrors },
    setValue,
    setError,
    clearErrors,
  } = useFormContext();
  const fieldError =
    typeof formErrors[name]?.message === 'string'
      ? formErrors[name].message
      : '';

  const {
    maxFiles = 3,
    maxSize = 0.5 * 1024 * 1024,
    acceptedTypes,
  } = fileConfig;

  const currentConfig = useMemo(
    () => ({
      maxFiles,
      maxSize,
      acceptedTypes,
    }),
    [maxFiles, maxSize, acceptedTypes],
  );

  const files = value ?? [];

  const canAddMore = files.length > 0 && files.length < maxFiles;

  const setValueAndError = (files: (Media | undefined)[], errors: string) => {
    setValue(name, files.length ? files : undefined, {
      shouldValidate: !files.length,
      shouldDirty: true,
      shouldTouch: true,
    });

    if (errors.length) {
      setError(name, {
        type: 'manual',
        message: errors,
      });
    } else {
      clearErrors(name);
    }
  };

  const onPressInput = async () => {
    const res = await onUploadPress(currentConfig);
    if (!res) return;
    const { files: filteredFiles, errors } = filterFilesAndErrors(res);

    setValueAndError(filteredFiles, errors);
  };

  const onRemoveFile = (file: Media) => {
    const mutateFiles = files.filter(
      currentFile => currentFile.uri !== file.uri,
    );
    const validatedFiles = mutateFiles.map(item =>
      validateFile(item, currentConfig),
    );
    const { files: updatedFiles, errors } =
      filterFilesAndErrors(validatedFiles);

    setValueAndError(updatedFiles, errors);
  };

  return (
    <FeildWrapper
      ref={fieldContainerRef}
      required={required}
      label={label}
      error={fieldError}
      helperText={helperText}
    >
      {files.length ? (
        <AppRow>
          {files.map(item => (
            <AppPressable style={styles.pressable} key={item.uri}>
              <AppImage
                source={item}
                topRightIconName="X"
                toprightOnPress={() => onRemoveFile(item)}
                fallbackComponent={<Upload size={moderateScale(Sizes._5xl)} />}
              />
            </AppPressable>
          ))}
        </AppRow>
      ) : (
        <AppPressable onPress={onPressInput}>
          <AppImage
            fallbackComponent={<Upload size={moderateScale(Sizes._5xl)} />}
          />
        </AppPressable>
      )}
      {canAddMore && null}
    </FeildWrapper>
  );
};
const styles = StyleSheet.create({
  pressable: { flex: 1 },
});
