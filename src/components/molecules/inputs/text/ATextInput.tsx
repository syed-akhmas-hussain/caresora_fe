import { IconName } from '@/assets/Icons/svg';
import { AppIconButton, AppIconButtonProps } from '@/components/atoms';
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
import { FiledWrapper } from '../components';
export type InputLabelAndErrors = Partial<
  Record<'label' | 'error' | 'helperText', string>
> & {
  required?: boolean;
};
export type ATextInputProps = {
  containerStyle?: StyleProp<ViewStyle>;
  rightIcon?: IconName;
  onRightIconPress?: (event: GestureResponderEvent) => void;
} & InputLabelAndErrors &
  TextInputProps &
  Pick<AppIconButtonProps, 'iconColor' | 'iconShape' | 'iconSize'>;
export const ATextInput = forwardRef<TextInput, ATextInputProps>(
  (
    {
      label = 'Text Input',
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
        <FiledWrapper
          required={required}
          label={label}
          error={error}
          helperText={helperText}
        >
          <View style={[styles.inputContainer, styles.fullWidth]}>
            <TextInput
              ref={ref}
              {...rest}
              style={[
                styles.input,
                rest.multiline ? styles.multilineInput : styles.singleLineInput,
              ]}
            />
            {rightIcon && (
              <AppIconButton
                iconName={rightIcon}
                onPress={onRightIconPress}
                containerStyle={styles.rightIconContainer}
                style={styles.rightIcon}
                borderless
              />
            )}
          </View>
        </FiledWrapper>
      </View>
    );
  },
);
const styles = StyleSheet.create({
  container: {},
  fullWidth: {
    width: '100%',
  },
  inputContainer: {
    position: 'relative',
  },
  input: {
    paddingHorizontal: scale(Sizes.xs),
    paddingVertical: verticalScale(Sizes._2xs),
    borderWidth: 1,
    borderColor: Colors.semantic.border,
    borderRadius: moderateScale(Sizes.sm),
    color: Colors.semantic.text,
  },
  singleLineInput: {
    height: verticalScale(Sizes._6xl),
  },

  multilineInput: {
    minHeight: verticalScale(Sizes._6xl),
    textAlignVertical: 'top',
  },
  rightIconContainer: {
    position: 'absolute',
    right: 0,
    top: 0,

    width: verticalScale(Sizes._6xl),
    height: verticalScale(Sizes._6xl),
    overflow: 'hidden',
  },

  rightIcon: {
    width: '100%',
    height: '100%',

    justifyContent: 'center',
    alignItems: 'center',
  },
});
