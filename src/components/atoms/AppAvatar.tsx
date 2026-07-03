import { forwardRef } from 'react';
import { AppImage, AppImageProps } from './AppImage';
import { moderateScale, Sizes, ZIndex } from '@/theme';
import { Image, View } from 'react-native';
import { AvatarPlaceholder } from '@/assets/Icons/images';
import { AppIconButton } from './AppIconButton';
import { IconName } from '@/assets/Icons/svg';
export interface AppAvatarProps extends AppImageProps {
  size?: number | Extract<keyof typeof Sizes, 'sm' | 'md' | 'lg' | 'xl'>;
  topRightIconName?: IconName;
  bottomRightIconName?: IconName;
}
export const AppAvatar = forwardRef<Image, AppAvatarProps>(
  (
    {
      size = moderateScale(Sizes._4xl * 2),
      topRightIconName,
      bottomRightIconName,
      ...props
    },
    ref,
  ) => {
    const resolvedSize =
      typeof size === 'number'
        ? moderateScale(size)
        : moderateScale(Sizes[size]);
    return (
      <View>
        <AppImage
          ref={ref}
          {...props}
          style={[{ width: resolvedSize, height: resolvedSize }, props.style]}
          radius={resolvedSize / 2}
          fallbackSource={AvatarPlaceholder}
        />
        {topRightIconName && (
          <AppIconButton
            name={topRightIconName}
            shape="circle"
            style={{
              position: 'absolute',
              right: -moderateScale(Sizes._2xs),
              top: moderateScale(0),
              zIndex: ZIndex.floatingIcon,
            }}
          />
        )}
        {bottomRightIconName && (
          <AppIconButton
            name={bottomRightIconName}
            shape="circle"
            style={{
              position: 'absolute',
              right: -moderateScale(Sizes._2xs),
              bottom: moderateScale(0),
              zIndex: ZIndex.dropdown,
            }}
          />
        )}
      </View>
    );
  },
);
AppAvatar.displayName = 'AppAvatar';
