import { AppText } from '@/components/atoms';
import { Colors, scale, Sizes, verticalScale } from '@/theme';
import { forwardRef, ReactNode } from 'react';
import { StyleProp, StyleSheet, View, ViewStyle } from 'react-native';
import { InputLabelAndErrors } from '../text/types';

type FeildWrapperProps = {
  required?: boolean;
  children: ReactNode;
  containerStyles?: StyleProp<ViewStyle>;
} & InputLabelAndErrors;
export const FeildWrapper = forwardRef<View, FeildWrapperProps>(
  (
    { label, required = true, children, error, helperText, containerStyles },
    ref,
  ) => {
    return (
      <View ref={ref} style={containerStyles}>
        <View style={[styles.label]}>
          {required && <AppText.Label style={styles.required}>*</AppText.Label>}
          <AppText.Label>{label}</AppText.Label>
        </View>
        {children}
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
