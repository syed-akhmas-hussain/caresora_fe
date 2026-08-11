import { scale, Sizes } from '@/theme';
import { Children, cloneElement, isValidElement, ReactElement } from 'react';
import { StyleProp, StyleSheet, View, ViewStyle } from 'react-native';

type AppRowChildProps = {
  style?: StyleProp<ViewStyle>;
};

type AppRowProps = {
  children: ReactElement<AppRowChildProps> | ReactElement<AppRowChildProps>[];
  gap?: number;
};
export const AppRow = ({ children, gap = 12 }: AppRowProps) => {
  return (
    <View style={[styles.row, { gap: scale(gap) }]}>
      {Children.map(children, child =>
        isValidElement(child)
          ? cloneElement(child, {
              style: [styles.field, child.props.style],
            })
          : child,
      )}
    </View>
  );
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
