import { AppIconButton } from '@/components/atoms';
import { Colors, moderateScale, scale, Sizes, verticalScale } from '@/theme';
import { forwardRef } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';
import { FeildWrapper } from '../components';
import { ATextInputProps } from './types';

export const ATextInput = forwardRef<TextInput, ATextInputProps>(
  (
    {
      label = 'Text Input',
      error,
      helperText,
      required = true,
      containerStyle,
      rightIcon,
      onRightIconPress,
      fieldContainerRef,
      onChange,
      ...rest
    },
    ref,
  ) => {
    return (
      <FeildWrapper
        ref={fieldContainerRef}
        required={required}
        label={label}
        error={error}
        helperText={helperText}
        containerStyles={[styles.container, styles.fullWidth, containerStyle]}
      >
        <View style={[styles.inputContainer, styles.fullWidth]}>
          <TextInput
            ref={ref}
            {...rest}
            style={[
              styles.input,
              rest.multiline ? styles.multilineInput : styles.singleLineInput,
            ]}
            onChangeText={onChange}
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
      </FeildWrapper>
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
