import { forwardRef } from 'react';
import { ATextInput, ATextInputProps } from './ATextInput';
import { TextInput } from 'react-native-gesture-handler';

type ANumberInputProps = Omit<ATextInputProps, 'keyboardType'>;
export const ANumberInput = forwardRef<TextInput, ANumberInputProps>(
  ({ label = 'Number', ...rest }, ref) => {
    return (
      <ATextInput
        ref={ref}
        label={label}
        {...rest}
        keyboardType="number-pad"
        inputMode="numeric"
      />
    );
  },
);
