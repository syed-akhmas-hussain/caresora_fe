import { AppAvatar } from '@/components/atoms';
import { forwardRef, useMemo } from 'react';
import { Image } from 'react-native';
import { FeildWrapper } from '../components';
import { AppAvatarUploaderProps } from './types';
import { onPressInput, onRemoveFile } from '@/utils/utils.file';
import { useField } from '@/hooks';
import { Media } from '@/types/types';
import { useFormContext } from 'react-hook-form';

export const AppAvatarUploader = forwardRef<Image, AppAvatarUploaderProps>(
  (
    {
      label,
      required,
      helperText,
      containerStyles,
      fieldContainerRef,
      value,
      fileConfig = {},
      ...rest
    },
    ref,
  ) => {
    const { badge: _badge, ...props } = rest;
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
      maxFiles = 1,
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

    const file = Array.isArray(value) ? value[0] : value;
    const onImagePress = async () =>
      await onPressInput(currentConfig, name, {
        setValue,
        setError,
        clearErrors,
      });

    const onRemoveImage = (_file: Media) => {
      onRemoveFile(
        _file,
        currentConfig,
        Array.isArray(_file) ? _file : [_file],
        { setValue, setError, clearErrors },
        name,
      );
    };
    return (
      <FeildWrapper
        ref={fieldContainerRef}
        label={label ?? 'Avatar Input'}
        required={required}
        error={fieldError}
        helperText={helperText}
        containerStyles={containerStyles}
      >
        <AppAvatar
          {...props}
          ref={ref}
          source={file}
          topRightIconName="X"
          toprightOnPress={() => file && onRemoveImage(file)}
          bottomRightIconName="Camera"
          bottomRightOnPress={onImagePress}
          isAvatar
        />
      </FeildWrapper>
    );
  },
);
AppAvatarUploader.displayName = 'AppAvatarUploader';
