import { scale, Sizes } from '@/theme';
import { ReactElement } from 'react';
import { StyleProp, StyleSheet, View, ViewStyle } from 'react-native';

type AppRowChildProps = {
  style?: StyleProp<ViewStyle>;
};

type AppRowProps = {
  children: ReactElement<AppRowChildProps> | ReactElement<AppRowChildProps>[];
  gap?: number;
};
export const AppRow = ({ children, gap = 12 }: AppRowProps) => {
  return <View style={[styles.row, { gap: scale(gap) }]}>{children}</View>;
};
const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: scale(Sizes.sm),
  },
  field: {
    flex: 1,
  },
});
