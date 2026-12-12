import { forwardRef } from 'react';
import { ATextInput } from './ATextInput';
import { ANumberInputProps } from './types';
import { TextInput } from 'react-native';

export const ANumberInput = forwardRef<TextInput, ANumberInputProps>(
  ({ label = 'Number', onChange, ...rest }, ref) => {
    return (
      <ATextInput
        ref={ref}
        label={label}
        {...rest}
        keyboardType="number-pad"
        inputMode="numeric"
        value={rest?.value == null ? '' : String(rest?.value)}
        onChange={text => {
          onChange?.(text === '' ? undefined : Number(text));
        }}
      />
    );
  },
);
