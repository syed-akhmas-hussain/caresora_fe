import React, { forwardRef } from 'react';
import { ColorValue, Switch, SwitchProps } from 'react-native';

import { Colors } from '@/theme';

export interface AppSwitchProps extends SwitchProps {
  thumbColor?: ColorValue;

  trackColor?: {
    true?: ColorValue;
    false?: ColorValue;
  };
}
export const AppSwitch = forwardRef<Switch, AppSwitchProps>(
  ({ thumbColor, trackColor, disabled, ...props }, ref) => {
    const resolvedTrackColor = {
      false: disabled ? Colors.gray.c200 : Colors.gray.c300,

      true: disabled ? Colors.primary.c200 : Colors.primary.c500,

      ...trackColor,
    };

    const resolvedThumbColor =
      thumbColor ?? (disabled ? Colors.gray.c100 : Colors.common.white);
    return (
      <Switch
        ref={ref}
        {...props}
        disabled={disabled}
        thumbColor={resolvedThumbColor}
        trackColor={resolvedTrackColor}
      />
    );
  },
);
AppSwitch.displayName = 'AppSwitch';
