import { forwardRef } from 'react';
import { Image } from 'react-native';
import { AppAvatar, AppAvatarProps } from '../atoms/AppAvatar';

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
