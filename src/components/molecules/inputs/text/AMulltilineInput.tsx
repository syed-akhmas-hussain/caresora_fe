import { forwardRef } from 'react';
import { ATextInput, ATextInputProps } from './ATextInput';
import { TextInput } from 'react-native-gesture-handler';

export const AMultilineInput = forwardRef<TextInput, ATextInputProps>(
  ({ label = 'Multi line', ...rest }, ref) => {
    return (
      <ATextInput
        ref={ref}
        label={label}
        numberOfLines={3}
        {...rest}
        multiline
      />
    );
  },
);
