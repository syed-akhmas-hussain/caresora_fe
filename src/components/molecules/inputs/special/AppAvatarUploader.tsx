import { AppAvatar, AppAvatarProps } from '@/components/atoms';
import { forwardRef } from 'react';
import { Image, StyleProp, ViewStyle } from 'react-native';
import { FieldContainerRef } from '../text/types';
import { FeildWrapper } from '../components';
import { onUploadPress } from '@/utils';
import { AFileInputProps } from './types';

type AppAvatarUploaderProps = AppAvatarProps & {
  containerStyles?: StyleProp<ViewStyle>;
} & FieldContainerRef &
  AFileInputProps;
export const AppAvatarUploader = forwardRef<Image, AppAvatarUploaderProps>(
  (
    {
      label,
      required,
      error,
      helperText,
      containerStyles,
      fieldContainerRef,
      value,
      onChange,
      ...rest
    },
    ref,
  ) => {
    const onPress = () => onUploadPress(onChange);
    return (
      <FeildWrapper
        ref={fieldContainerRef}
        label={label ?? 'Avatar Input'}
        required={required}
        error={error}
        helperText={helperText}
        containerStyles={containerStyles}
      >
        <AppAvatar
          {...rest}
          ref={ref}
          source={value}
          topRightIconName="X"
          bottomRightIconName="Camera"
          bottomRightOnPress={onPress}
        />
      </FeildWrapper>
    );
  },
);
AppAvatarUploader.displayName = 'AppAvatarUploader';
