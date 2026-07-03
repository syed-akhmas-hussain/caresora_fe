import { forwardRef } from 'react';
import { AppAvatar, AppAvatarProps } from '../atoms';
import { Image } from 'react-native';

interface AppAvatarUploaderProps extends AppAvatarProps {}
export const AppAvatarUploader = forwardRef<Image, AppAvatarUploaderProps>(
  (props, ref) => {
    return (
      <AppAvatar
        {...props}
        ref={ref}
        topRightIconName="X"
        bottomRightIconName="Camera"
      />
    );
  },
);
AppAvatarUploader.displayName = 'AppAvatarUploader';
