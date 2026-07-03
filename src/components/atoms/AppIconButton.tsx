import { Colors, moderateScale, Sizes } from '@/theme';
import { View } from 'react-native';
import { forwardRef } from 'react';
import { IconName } from '@/assets/Icons/svg';
import AppPressable, { AppPressableProps } from './AppPressable';
import { AppIcon } from './AppIcon';

export interface AppIconButtonProps extends AppPressableProps {
  name?: IconName;
  size?: number;
  color?: string;
  shape?: 'square' | 'circle';
}
export const AppIconButton = forwardRef<View, AppIconButtonProps>(
  (
    {
      name = 'X',
      size = moderateScale(Sizes.lg),
      color = Colors.common.black,
      shape = 'square',
      ...props
    },
    ref,
  ) => {
    return (
      <AppPressable
        ref={ref}
        {...props}
        hitSlop={props?.hitSlop ?? Sizes.sm}
        style={state => {
          const baseStyle = {
            borderWidth: 1,
            borderColor: Colors.semantic.border,
            borderRadius:
              shape === 'circle'
                ? moderateScale(size / 2)
                : moderateScale(Sizes._2xs),
          };
          return typeof props?.style === 'function'
            ? [props.style(state), baseStyle]
            : [props.style, baseStyle];
        }}
      >
        <AppIcon name={name} size={size} color={color} />
      </AppPressable>
    );
  },
);
AppIconButton.displayName = 'AppIconButton';
