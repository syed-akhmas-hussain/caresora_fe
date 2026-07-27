import React, { forwardRef, useState } from 'react';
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
    const [isEnabled, setIsEnabled] = useState(false);
    const toggleSwitch = () => setIsEnabled(prev => !prev);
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
        value={isEnabled}
        onValueChange={toggleSwitch}
        {...props}
        disabled={disabled}
        thumbColor={resolvedThumbColor}
        trackColor={resolvedTrackColor}
        style={{ transform: [{ scaleX: 1.2 }, { scaleY: 1.2 }] }}
      />
    );
  },
);
AppSwitch.displayName = 'AppSwitch';
