import { AppColumn, AppIconButton } from '@/components/atoms';
import { Colors, moderateScale, Sizes } from '@/theme';
import { StyleSheet } from 'react-native';
import { CardProps } from './types';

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
