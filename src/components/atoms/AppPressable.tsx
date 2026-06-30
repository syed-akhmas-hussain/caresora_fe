import { Colors } from '@/theme';
import { isIos } from '@/utils';
import React, { forwardRef } from 'react';
import { Pressable, PressableProps, View } from 'react-native';

export type AppPressableProps = PressableProps & {
  pressedOpacity?: number;
};

const AppPressable = forwardRef<View, AppPressableProps>(
  ({ pressedOpacity = 0.8, style, android_ripple, ...props }, ref) => {
    return (
      <Pressable
        ref={ref}
        android_ripple={
          android_ripple ?? {
            color: Colors.gray.c300,
          }
        }
        style={state => {
          const pressedStyle =
            isIos && state.pressed ? { opacity: pressedOpacity } : undefined;

          if (typeof style === 'function') {
            return [style(state), pressedStyle];
          }

          return [style, pressedStyle];
        }}
        {...props}
      />
    );
  },
);

AppPressable.displayName = 'AppPressable';

export default AppPressable;
