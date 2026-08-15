import { AppText } from '@/components/atoms';
import { Colors, scale, Sizes, verticalScale } from '@/theme';
import { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

type FiledWrapperProps = {
  label: string;
  required?: boolean;
  children: ReactNode;
  error?: string;
  helperText?: string;
};
export const FiledWrapper = ({
  label,
  required = true,
  children,
  error,
  helperText,
}: FiledWrapperProps) => {
  return (
    <>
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
    </>
  );
};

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
