import { AppAvatar, AppAvatarProps } from '@/components/atoms';
import { forwardRef } from 'react';
import { Image, StyleProp, ViewStyle } from 'react-native';
import { FieldContainerRef, InputLabelAndErrors } from '../text/types';
import { FeildWrapper } from '../components';

type AppAvatarUploaderProps = AppAvatarProps &
  InputLabelAndErrors & {
    containerStyles: StyleProp<ViewStyle>;
  } & FieldContainerRef;
export const AppAvatarUploader = forwardRef<Image, AppAvatarUploaderProps>(
  (
    {
      label,
      required,
      error,
      helperText,
      containerStyles,
      fieldContainerRef,
      ...rest
    },
    ref,
  ) => {
    return (
      <FeildWrapper
        ref={fieldContainerRef}
        label={label ?? ''}
        required={required}
        error={error}
        helperText={helperText}
        containerStyles={containerStyles}
      >
        <AppAvatar
          {...rest}
          ref={ref}
          topRightIconName="X"
          bottomRightIconName="Camera"
        />
      </FeildWrapper>
    );
  },
);
AppAvatarUploader.displayName = 'AppAvatarUploader';
