import { forwardRef } from 'react';
import { AppImage, AppImageProps } from './AppImage';
import { moderateScale, Sizes, ZIndex } from '@/theme';
import { Image, StyleSheet } from 'react-native';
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
      <>
        <AppImage
          ref={ref}
          {...props}
          style={[{ width: resolvedSize, height: resolvedSize }, props.style]}
          radius={resolvedSize / 2}
          fallbackSource={AvatarPlaceholder}
        />
        {topRightIconName && (
          <AppIconButton
            iconName={topRightIconName}
            iconShape="circle"
            style={[styles.topRightIcon, styles.commonStyles]}
          />
        )}
        {bottomRightIconName && (
          <AppIconButton
            iconName={bottomRightIconName}
            iconShape="circle"
            style={[styles.bottomRightIcon, styles.commonStyles]}
          />
        )}
      </>
    );
  },
);
AppAvatar.displayName = 'AppAvatar';
const styles = StyleSheet.create({
  commonStyles: {
    position: 'absolute',
    right: -moderateScale(Sizes._2xs),
  },
  topRightIcon: {
    top: moderateScale(0),
    zIndex: ZIndex.floatingIcon,
  },
  bottomRightIcon: {
    bottom: moderateScale(0),
    zIndex: ZIndex.dropdown,
  },
});
