import { Colors, moderateScale, scale, Sizes, verticalScale } from '@/theme';
import { forwardRef } from 'react';
import {
  ImageStyle,
  StyleProp,
  StyleSheet,
  TextStyle,
  View,
  ViewStyle,
} from 'react-native';
import {
  CallingCode,
  CountryCode,
  PhoneInput,
  PhoneInputProps,
} from 'react-native-phone-entry';
import { InputLabelAndErros } from './ATextInput';
import { AppText } from '@/components/atoms';
export type Phonenumber = {
  countryCode: CountryCode;
  callingCode: CallingCode;
  phoneNumber: string;
};
type APhoneInputProps = PhoneInputProps & {
  containerStyle?: StyleProp<ViewStyle>;
  textInputStyle?: StyleProp<TextStyle>;
  flagButtonStyle?: StyleProp<ViewStyle>;
  codeTextStyle?: StyleProp<TextStyle>;
  dropDownImageStyle?: StyleProp<ImageStyle>;
  enableDarkTheme?: boolean;
} & InputLabelAndErros;
export const APhoneInput = forwardRef<View, APhoneInputProps>(
  (
    {
      containerStyle,
      textInputStyle,
      flagButtonStyle,
      codeTextStyle,
      dropDownImageStyle,
      enableDarkTheme,
      onChangeCountry,
      onChangeText,
      defaultValues,
      label = 'Phone Input',
      required = true,
      error,
      helperText,
      ...rest
    },
    ref,
  ) => {
    return (
      <View ref={ref} style={styles.contentContainer}>
        {label && (
          <View style={[styles.label]}>
            {required && (
              <AppText.Label style={styles.required}>*</AppText.Label>
            )}
            <AppText.Label>{label}</AppText.Label>
          </View>
        )}
        <PhoneInput
          defaultValues={
            defaultValues ?? {
              countryCode: 'US',
              callingCode: '+1',
              phoneNumber: '',
            }
          }
          //   value=""
          onChangeText={text => {
            console.log('Phone number:', text);
            onChangeText?.(text);
          }}
          onChangeCountry={country => {
            console.log('Country:', country);
            onChangeCountry?.(country);
          }}
          countryPickerProps={{
            withFilter: true,
            withFlag: true,
            withCountryNameButton: true,
          }}
          theme={{
            containerStyle: [styles.container, containerStyle],
            textInputStyle,
            flagButtonStyle,
            codeTextStyle,
            dropDownImageStyle,
            enableDarkTheme,
          }}
          hideDropdownIcon={false}
          isCallingCodeEditable={false}
        />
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
  contentContainer: {},
  container: {
    width: '100%',
    height: verticalScale(Sizes._6xl),
    borderWidth: 1,
    borderColor: Colors.semantic.border,
    borderRadius: moderateScale(Sizes.sm),
    color: Colors.semantic.text,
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
