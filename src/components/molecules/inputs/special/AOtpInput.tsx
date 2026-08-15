import { Colors, moderateScale, scale, Sizes, verticalScale } from '@/theme';
import { forwardRef } from 'react';
import {
  StyleProp,
  StyleSheet,
  TextStyle,
  View,
  ViewStyle,
} from 'react-native';
import { OtpInput, OtpInputProps } from 'react-native-otp-entry';
import { InputLabelAndErrors } from '../text';
import { FiledWrapper } from '../components';
type AOtpInputProps = Omit<OtpInputProps, 'theme'> &
  InputLabelAndErrors & {
    containerStyle?: StyleProp<ViewStyle>;
    pinCodeContainerStyle?: StyleProp<ViewStyle>;
    filledPinCodeContainerStyle?: StyleProp<ViewStyle>;
    pinCodeTextStyle?: StyleProp<TextStyle>;
    focusStickStyle?: StyleProp<ViewStyle>;
    focusedPinCodeContainerStyle?: StyleProp<ViewStyle>;
    disabledPinCodeContainerStyle?: StyleProp<ViewStyle>;
    placeholderTextStyle?: StyleProp<TextStyle>;
  };
export const AOtpInput = forwardRef<View, AOtpInputProps>(
  (
    {
      label = 'OTP Input',
      required = false,
      error,
      helperText,
      onBlur,
      onFilled,
      onFocus,
      onTextChange,
      placeholder,
      containerStyle,
      pinCodeContainerStyle,
      filledPinCodeContainerStyle,
      pinCodeTextStyle,
      focusStickStyle,
      focusedPinCodeContainerStyle,
      disabledPinCodeContainerStyle,
      placeholderTextStyle,
      numberOfDigits = 4,
      textProps,
      textInputProps,
      ...rest
    },
    ref,
  ) => {
    return (
      <View ref={ref} style={styles.contentContainer}>
        <FiledWrapper
          label={label}
          required={required}
          error={error}
          helperText={helperText}
        >
          <OtpInput
            numberOfDigits={numberOfDigits}
            focusColor={Colors.primary.c400}
            autoFocus={false}
            placeholder={placeholder}
            disabled={false}
            type="numeric"
            focusStickBlinkingDuration={500}
            onFocus={onFocus}
            onBlur={onBlur}
            onTextChange={onTextChange}
            onFilled={onFilled}
            textInputProps={{
              accessibilityLabel: 'One-Time Password',
              ...textInputProps,
            }}
            textProps={{
              accessibilityRole: 'text',
              accessibilityLabel: 'OTP digit',
              allowFontScaling: false,
              ...textProps,
            }}
            theme={{
              containerStyle: StyleSheet.flatten([
                styles.container,
                containerStyle,
              ]),
              pinCodeContainerStyle: StyleSheet.flatten([
                styles.pinCodeContainer,
                pinCodeContainerStyle,
              ]),
              pinCodeTextStyle: StyleSheet.flatten([
                styles.pinCodeText,
                pinCodeTextStyle,
              ]),
              focusStickStyle: StyleSheet.flatten([
                styles.focusStick,
                focusStickStyle,
              ]),
              focusedPinCodeContainerStyle: StyleSheet.flatten(
                focusedPinCodeContainerStyle,
              ),
              placeholderTextStyle: StyleSheet.flatten(placeholderTextStyle),
              filledPinCodeContainerStyle: StyleSheet.flatten(
                filledPinCodeContainerStyle,
              ),
              disabledPinCodeContainerStyle: StyleSheet.flatten(
                disabledPinCodeContainerStyle,
              ),
            }}
            {...rest}
            hideStick
            secureTextEntry
            blurOnFilled
          />
        </FiledWrapper>
      </View>
    );
  },
);
const styles = StyleSheet.create({
  contentContainer: {},
  container: {
    width: '100%',
    height: verticalScale(Sizes._6xl),
  },
  pinCodeContainer: {
    borderColor: Colors.semantic.border,
    borderWidth: 1,
    borderRadius: moderateScale(Sizes.sm),
  },
  pinCodeText: {
    color: Colors.semantic.text,
  },
  focusStick: {
    backgroundColor: Colors.semantic.text,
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
  error: {
    color: Colors.semantic.error,
  },
});
