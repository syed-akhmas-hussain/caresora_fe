import {
  AppColumn,
  AppIconButton,
  AppIconButtonProps,
} from '@/components/atoms';
import { Colors, moderateScale, Sizes } from '@/theme';
import { ReactNode } from 'react';
import { StyleSheet, ViewProps } from 'react-native';

type CardProps = {
  children: ReactNode;
  style?: ViewProps['style'];
  btnConfig?: AppIconButtonProps;
};
export const Card = ({ children, style, btnConfig }: CardProps) => {
  return (
    <AppColumn columnStyle={[styles.columnStyle, style]}>
      {btnConfig?.onPress && (
        <AppIconButton
          iconName="ChevronRight"
          iconSize={20}
          borderless
          iconColor={Colors.badge.neutral.text}
          {...btnConfig}
          onPress={btnConfig?.onPress}
          containerStyle={[styles.btn, btnConfig?.containerStyle]}
        />
      )}
      {children}
    </AppColumn>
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
  btn: {
    alignSelf: 'flex-end',
  },
});
