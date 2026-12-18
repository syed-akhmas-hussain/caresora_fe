import { Colors, Radius, Sizes, verticalScale } from '@/theme';
import { StyleSheet, View } from 'react-native';
import { CallingCode, CountryCode, PhoneInput } from 'react-native-phone-entry';
import { FeildWrapper } from '../components';
import { APhoneInputProps, defaultPhoneNumber } from './types';
import React, { useEffect, useRef, useState } from 'react';
import { useBottomSheetInputProps } from '@/hooks';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CountryFilter } from 'react-native-country-picker-modal';
import { AppIconButton } from '@/components/atoms';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

const isSame = (a?: Partial<PhoneNumber>, b?: Partial<PhoneNumber>) =>
  a?.phoneNumber === b?.phoneNumber &&
  a?.countryCode === b?.countryCode &&
  a?.callingCode === b?.callingCode;

export type PhoneNumber = {
  countryCode: CountryCode;
  callingCode: CallingCode;
  phoneNumber: string;
};

export const APhoneInput = ({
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
  fieldContainerRef,
  inBottomSheet = false,
  ...rest
}: APhoneInputProps) => {
  const currentValue = value ?? defaultValues ?? defaultPhoneNumber;
  const sheetInputProps = useBottomSheetInputProps(inBottomSheet);
  // last value this input itself reported (or the initial one)
  const lastEmitted = useRef<Partial<PhoneNumber> | undefined>(currentValue);
  const [resetKey, setResetKey] = useState(0);

  useEffect(() => {
    if (!isSame(value, lastEmitted.current)) {
      lastEmitted.current = value;
      setResetKey(k => k + 1); // external change -> remount with new defaults
    }
  }, [value]);

  const emit = (next: PhoneNumber) => {
    lastEmitted.current = next;
    onChange?.(next);
  };

  return (
    <FeildWrapper
      required={required}
      label={label}
      error={error}
      helperText={helperText}
      containerStyles={styles.contentContainer}
      ref={fieldContainerRef}
    >
      <PhoneInput
        key={resetKey}
        maskInputProps={{ ...rest.maskInputProps, ...sheetInputProps }}
        hideDropdownIcon={false}
        isCallingCodeEditable={false}
        {...rest}
        defaultValues={currentValue}
        onChangeText={text => emit({ ...currentValue, phoneNumber: text })}
        onChangeCountry={country =>
          emit({
            ...currentValue,
            callingCode: country.callingCode[0],
            countryCode: country.cca2,
          })
        }
        countryPickerProps={{
          withFilter: true,
          withFlag: true,
          withCountryNameButton: true,
          withCloseButton: false,
          ...countryPickerProps,
          renderCountryFilter: props => (
            <GestureHandlerRootView style={styles.gestureRoot}>
              <SafeAreaView edges={['top']} style={styles.header}>
                <AppIconButton
                  iconName="X"
                  iconSize={28}
                  borderless
                  onPress={(props as any).onClose}
                  style={styles.close}
                />

                <View style={styles.filterBox}>
                  <CountryFilter
                    {...props}
                    placeholder="Search country"
                    placeholderTextColor="#9CA3AF"
                    style={[props.style, styles.filterInput]}
                  />
                </View>
              </SafeAreaView>
            </GestureHandlerRootView>
          ),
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
    </FeildWrapper>
  );
};
const styles = StyleSheet.create({
  contentContainer: {},
  container: {
    width: '100%',
    height: verticalScale(Sizes._6xl),
    borderWidth: 1,
    borderColor: Colors.border.default,
    borderRadius: Radius.md,
    backgroundColor: Colors.background,
  },
  textInputStyle: {
    color: Colors.text.primary,
  },
  filterBox: {
    backgroundColor: Colors.background, // light grey, set this to a token from your theme
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.border.default,
    paddingHorizontal: 12,
    marginVertical: 8,
    justifyContent: 'center',
  },
  filterInput: {
    height: 44,
    color: Colors.text.primary,
    backgroundColor: 'transparent',
    borderBottomWidth: 0, // removes the default underline, if the library adds one
  },
  gestureRoot: { flex: 1 },
  header: { paddingHorizontal: 12 },
  close: { alignSelf: 'flex-start' },
});
