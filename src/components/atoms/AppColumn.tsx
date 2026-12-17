import { scale, Sizes, verticalScale } from '@/theme';
import { ReactNode } from 'react';
import {
  StyleProp,
  StyleSheet,
  View,
  ViewProps,
  ViewStyle,
} from 'react-native';

export type AppColumnProps = {
  children: ReactNode;
  gap?: number;
  justifyContent?:
    | 'flex-start'
    | 'flex-end'
    | 'center'
    | 'space-between'
    | 'space-around'
    | 'space-evenly'
    | undefined;
  columnStyle?: StyleProp<ViewStyle>;
} & ViewProps;

export const AppColumn = ({
  children,
  gap = 12,
  justifyContent,
  columnStyle,
  ...rest
}: AppColumnProps) => {
  return (
    <View
      {...rest}
      style={[
        styles.column,
        !justifyContent ? { gap: verticalScale(gap) } : { justifyContent },
        columnStyle,
      ]}
    >
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  column: {
    flexDirection: 'column',
    alignItems: 'center',
    gap: scale(Sizes.sm),
    // flexWrap: 'wrap'
  },
});
