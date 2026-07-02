import { forwardRef } from 'react';
import { AppImage, AppImageProps } from './AppImage';
import { moderateScale, Sizes } from '@/theme';
import { Image } from 'react-native';
import { AvatarPlaceholder } from '@/assets/Icons/images';
interface AppAvatarProps extends AppImageProps {
  size?: number | Extract<keyof typeof Sizes, 'sm' | 'md' | 'lg' | 'xl'>;
}
export const AppAvatar = forwardRef<Image, AppAvatarProps>(
  ({ size = 'md', ...props }, ref) => {
    const resolvedSize =
      typeof size === 'number'
        ? moderateScale(size)
        : moderateScale(Sizes[size]);
    return (
      <AppImage
        ref={ref}
        {...props}
        style={[
          { width: resolvedSize, height: resolvedSize, ...props.style },
          props.style,
        ]}
        borderRadius={resolvedSize / 2}
        fallbackSource={AvatarPlaceholder}
      />
    );
  },
);
AppAvatar.displayName = 'AppAvatar';
