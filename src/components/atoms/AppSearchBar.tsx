import { forwardRef } from 'react';
import { ATextInput, ATextInputProps } from '../molecules/inputs/text';
import { TextInput } from 'react-native';
import { AppTextField } from '../molecules/common';

export type AppSearchBarProps = Omit<ATextInputProps, 'keyboardType'> & {
  withForm?: boolean;
};
export const AppSearchBar = forwardRef<TextInput, AppSearchBarProps>(
  ({ label = 'Search Bar', withForm = false, ...rest }, ref) => {
    const handleClear = () => {
      console.log('right icon pressed');
      rest?.onChange?.('');
    };
    const Wrapper = withForm ? ATextInput : AppTextField;
    return (
      <Wrapper
        ref={ref}
        label={label}
        {...rest}
        autoCapitalize="none"
        autoCorrect={false}
        rightIcon={'X'}
        onRightIconPress={handleClear}
        leftIcon={'Search'}
        onLeftIconPress={() => {}}
      />
    );
  },
);
