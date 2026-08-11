import { IconName } from '@/assets/Icons/svg';
import { AppIconButton, AppIconButtonProps, AppText } from '@/components/atoms';
import { Colors, moderateScale, scale, Sizes, verticalScale } from '@/theme';
import { forwardRef } from 'react';
import {
  GestureResponderEvent,
  StyleProp,
  StyleSheet,
  TextInput,
  TextInputProps,
  View,
  ViewStyle,
} from 'react-native';

export type ATextInputProps = {
  required?: boolean;
  containerStyle?: StyleProp<ViewStyle>;
  rightIcon?: IconName;
  onRightIconPress?: (event: GestureResponderEvent) => void;
} & Partial<Record<'label' | 'error' | 'helperText', string>> &
  TextInputProps &
  Pick<AppIconButtonProps, 'iconColor' | 'iconShape' | 'iconSize'>;
export const ATextInput = forwardRef<TextInput, ATextInputProps>(
  (
    {
      label,
      error,
      helperText,
      required = true,
      containerStyle,
      iconColor,
      rightIcon,
      onRightIconPress,
      ...rest
    },
    ref,
  ) => {
    return (
      <View style={[styles.container, styles.fullWidth, containerStyle]}>
        {label && (
          <View style={[styles.label]}>
            <AppText.Label style={styles.required}>*</AppText.Label>
            <AppText.Label>{label}</AppText.Label>
          </View>
        )}
        <View style={[styles.inputContainer, styles.fullWidth]}>
          <TextInput ref={ref} style={styles.input} {...rest} />
          {rightIcon && (
            <AppIconButton
              iconName={rightIcon}
              onPress={onRightIconPress}
              containerStyle={styles.rightIconContainer}
              style={styles.rightIcon}
              {...rest}
            />
          )}
        </View>
        {error ? (
          <AppText.Error style={styles.error}>{error}</AppText.Error>
        ) : helperText ? (
          <AppText.Caption>{helperText}</AppText.Caption>
        ) : null}
      </View>
    );
  },
);
const styles = StyleSheet.create({
  container: {},
  fullWidth: {
    width: '100%',
  },
  label: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: verticalScale(Sizes.xs),
    gap: scale(Sizes._2xs),
  },
  required: {
    color: Colors.semantic.error,
  },
  inputContainer: {
    position: 'relative',
  },
  input: {
    height: verticalScale(Sizes._6xl),
    paddingHorizontal: scale(Sizes.xs),
    paddingVertical: verticalScale(Sizes._2xs),
    borderWidth: 2,
    borderColor: Colors.semantic.border,
    borderRadius: moderateScale(Sizes.sm),
    color: Colors.semantic.text,
  },
  rightIconContainer: {
    position: 'absolute',
    right: 0,
    top: 0,

    width: verticalScale(Sizes._6xl),
    height: verticalScale(Sizes._6xl),

    borderTopRightRadius: moderateScale(Sizes.sm),
    borderBottomRightRadius: moderateScale(Sizes.sm),

    borderTopLeftRadius: 0,
    borderBottomLeftRadius: 0,

    overflow: 'hidden',
  },

  rightIcon: {
    width: '100%',
    height: '100%',

    justifyContent: 'center',
    alignItems: 'center',
  },
  error: {
    color: Colors.semantic.error,
  },
});
