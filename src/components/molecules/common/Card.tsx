import { AppColumn, AppPressable, AppPressableProps } from '@/components/atoms';
import { Colors, moderateScale, Sizes } from '@/theme';
import { ReactNode } from 'react';
import { StyleSheet, ViewProps } from 'react-native';

type CardProps = {
  children: ReactNode;
  style?: ViewProps['style'];
  onPress?: AppPressableProps['onPress'];
};
export const Card = ({ children, style, onPress, ...props }: CardProps) => {
  const Wrapper = onPress ? AppPressable : AppColumn;
  const styleProp = onPress
    ? {
        style: [styles.columnStyle, style],
      }
    : {
        columnStyle: [styles.columnStyle, style],
      };
  return (
    <Wrapper {...styleProp} {...props}>
      {children}
    </Wrapper>
  );
};

const styles = StyleSheet.create({
  columnStyle: {
    borderRadius: moderateScale(Sizes.md),
    borderWidth: 1,
    borderColor: Colors.border.default,
    backgroundColor: Colors.surface,
    padding: moderateScale(Sizes.sm),
    flexGrow: 1,
  },
});
