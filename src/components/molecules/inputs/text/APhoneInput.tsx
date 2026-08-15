import { Colors, moderateScale, Sizes, verticalScale } from '@/theme';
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
import { InputLabelAndErrors } from './ATextInput';
import { FiledWrapper } from '../components';
export type PhoneNumber = {
  countryCode: CountryCode;
  callingCode: CallingCode;
  phoneNumber: string;
};
export const defaultPhoneNumber: PhoneNumber = {
  countryCode: 'AZ',
  callingCode: '+994',
  phoneNumber: '',
};
type APhoneInputProps = Omit<
  PhoneInputProps,
  'theme' | 'value' | 'onChangeText' | 'onChangeCountry'
> &
  InputLabelAndErrors & {
    containerStyle?: StyleProp<ViewStyle>;
    textInputStyle?: StyleProp<TextStyle>;
    flagButtonStyle?: StyleProp<ViewStyle>;
    codeTextStyle?: StyleProp<TextStyle>;
    dropDownImageStyle?: StyleProp<ImageStyle>;
    enableDarkTheme?: boolean;
    onChange?: (value: PhoneNumber) => void;
    value?: PhoneNumber;
  };
export const APhoneInput = forwardRef<View, APhoneInputProps>(
  (
    {
      defaultValues,
      label = 'Phone Input',
      required = true,
      error,
      helperText,
      containerStyle,
      textInputStyle,
      flagButtonStyle,
      codeTextStyle,
      dropDownImageStyle,
      enableDarkTheme,
      value,
      countryPickerProps,
      onChange,
      ...rest
    },
    ref,
  ) => {
    const currentValue = value ?? defaultValues ?? defaultPhoneNumber;
    return (
      <View ref={ref} style={styles.contentContainer}>
        <FiledWrapper
          required={required}
          label={label}
          error={error}
          helperText={helperText}
        >
          <PhoneInput
            hideDropdownIcon={false}
            isCallingCodeEditable={false}
            {...rest}
            defaultValues={currentValue}
            value={value?.phoneNumber}
            onChangeText={text => {
              console.log('Phone number:', text);
              onChange?.({
                ...(value ?? currentValue),
                phoneNumber: text,
              });
            }}
            onChangeCountry={country => {
              console.log('Country:', country);
              onChange?.({
                ...(value ?? currentValue),
                callingCode: country?.callingCode[0],
                countryCode: country?.cca2,
              });
            }}
            countryPickerProps={{
              withFilter: true,
              withFlag: true,
              withCountryNameButton: true,
              ...countryPickerProps,
            }}
            theme={{
              containerStyle: [styles.container, containerStyle],
              textInputStyle: [styles.textInputStyle, textInputStyle],
              flagButtonStyle,
              codeTextStyle,
              dropDownImageStyle,
              enableDarkTheme,
            }}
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
    borderWidth: 1,
    borderColor: Colors.semantic.border,
    borderRadius: moderateScale(Sizes.sm),
  },
  textInputStyle: {
    color: Colors.semantic.text,
  },
});
