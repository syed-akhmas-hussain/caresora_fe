import { forwardRef } from 'react';
import { ATextInput, ATextInputProps } from './ATextInput';
import { TextInput } from 'react-native';
type AEmailInputProps = Omit<ATextInputProps, 'keyboardType'>;
export const AEmailInput = forwardRef<TextInput, AEmailInputProps>(
  ({ label = 'Email', ...rest }, ref) => {
    return (
      <ATextInput
        ref={ref}
        label={label}
        {...rest}
        keyboardType="email-address"
        autoCapitalize="none"
        autoCorrect={false}
      />
    );
  },
);
